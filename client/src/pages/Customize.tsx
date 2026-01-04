import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { FiUpload, FiCheck, FiX, FiSend, FiImage, FiBox, FiPackage } from "react-icons/fi";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader';
import { ThreeMFLoader } from 'three/examples/jsm/loaders/3MFLoader';
import { VRMLLoader } from 'three/examples/jsm/loaders/VRMLLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls';
import JSZip from 'jszip';

const PRESET_SIZES = ["15cm", "18cm", "24cm", "30cm"];

type PathType = null | "3d" | "image";
type ViewportTool = "orbit" | "rotate" | "pan" | "zoom";

export default function Customize() {
  const { toast } = useToast();
  const { isAuthenticated, user } = useAuth();
  const [, setLocation] = useLocation();
  
  const [selectedPath, setSelectedPath] = useState<PathType>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [customSize, setCustomSize] = useState<string>("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [isLoadingModel, setIsLoadingModel] = useState(false);
  const [activeTool, setActiveTool] = useState<ViewportTool>("orbit");
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });

  // Three.js refs
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const transformControlsRef = useRef<TransformControls | null>(null);
  const modelRef = useRef<THREE.Object3D | null>(null);

  // Update TransformControls mode when tool changes OR when model loads
  useEffect(() => {
    if (!transformControlsRef.current || !controlsRef.current || !modelRef.current) {
      return;
    }

    console.log('🔧 Tool changed to:', activeTool);
    
    const tcAny = transformControlsRef.current as any;

    if (activeTool === "orbit") {
      // ORBIT MODE - NO GIZMOS!
      transformControlsRef.current.enabled = false;
      transformControlsRef.current.visible = false;
      
      // FORCE HIDE gizmo and plane
      if (tcAny._gizmo) {
        tcAny._gizmo.visible = false;
        console.log('❌ Gizmos HIDDEN in orbit mode');
      }
      if (tcAny._plane) {
        tcAny._plane.visible = false;
      }
      
      controlsRef.current.enabled = true;
      console.log('✅ Orbit mode - NO gizmos, just camera rotation');
      
    } else if (activeTool === "rotate") {
      // ROTATE TOOL - SHOW GIZMOS!
      transformControlsRef.current.setMode('rotate');
      transformControlsRef.current.setSize(0.8);
      transformControlsRef.current.enabled = true;
      transformControlsRef.current.visible = true;
      
      // FORCE SHOW gizmo and plane
      if (tcAny._gizmo) {
        tcAny._gizmo.visible = true;
        console.log('✅ Gizmos VISIBLE - rotation circles');
      }
      if (tcAny._plane) {
        tcAny._plane.visible = true;
      }
      
      controlsRef.current.enabled = true;
      console.log('🔄 Rotate tool active with gizmos');
      
    } else if (activeTool === "pan") {
      // MOVE TOOL - SHOW GIZMOS!
      transformControlsRef.current.setMode('translate');
      transformControlsRef.current.setSize(0.8);
      transformControlsRef.current.enabled = true;
      transformControlsRef.current.visible = true;
      
      // FORCE SHOW gizmo and plane
      if (tcAny._gizmo) {
        tcAny._gizmo.visible = true;
        console.log('✅ Gizmos VISIBLE - movement arrows');
      }
      if (tcAny._plane) {
        tcAny._plane.visible = true;
      }
      
      controlsRef.current.enabled = true;
      console.log('✋ Move tool active with gizmos');
      
    } else if (activeTool === "zoom") {
      // SCALE TOOL - SHOW GIZMOS!
      transformControlsRef.current.setMode('scale');
      transformControlsRef.current.setSize(0.8);
      transformControlsRef.current.enabled = true;
      transformControlsRef.current.visible = true;
      
      // FORCE SHOW gizmo and plane
      if (tcAny._gizmo) {
        tcAny._gizmo.visible = true;
        console.log('✅ Gizmos VISIBLE - scale boxes');
      }
      if (tcAny._plane) {
        tcAny._plane.visible = true;
      }
      
      controlsRef.current.enabled = true;
      console.log('🔍 Scale tool active with gizmos');
    }
  }, [activeTool, uploadedFile]); // Add uploadedFile to trigger when model loads

  // Initialize Three.js scene
  useEffect(() => {
    if (!containerRef.current || !uploadedFile || selectedPath !== '3d') return;

    // Clean up previous scene
    if (sceneRef.current) {
      cleanupThreeJS();
    }

    initScene();
    loadModel(uploadedFile);

    return () => {
      cleanupThreeJS();
    };
  }, [uploadedFile, selectedPath]);

  const initScene = () => {
    if (!containerRef.current) return;

    // Create scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f5f5);
    sceneRef.current = scene;

    // Create camera
    const camera = new THREE.PerspectiveCamera(
      45,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(5, 5, 5);
    cameraRef.current = camera;

    // Create renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight1.position.set(10, 10, 5);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.4);
    directionalLight2.position.set(-10, 5, -5);
    scene.add(directionalLight2);

    // Add grid helper
    const gridHelper = new THREE.GridHelper(10, 10, 0xcccccc, 0xeeeeee);
    scene.add(gridHelper);

    // Add orbit controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2;
    controls.maxDistance = 20;
    controlsRef.current = controls;

    // Create transform controls
    const transformControls = new TransformControls(camera, renderer.domElement);
    
    console.log('🔧 TransformControls created');
    
    // Set properties - smaller size, NO default mode
    transformControls.setSpace('world');
    // DON'T set mode here - let it be set when tool is activated
    transformControls.setSize(0.8); // Smaller size
    transformControls.enabled = false; // Start disabled
    transformControls.visible = false; // Start hidden
    
    // TransformControls is NOT an Object3D!
    // We need to add its internal children to the scene
    const tcAny = transformControls as any;
    
    if (tcAny._root && tcAny._root.isObject3D) {
      scene.add(tcAny._root);
      console.log('✅ Added TransformControls._root to scene');
    }
    
    if (tcAny._gizmo && tcAny._gizmo.isObject3D) {
      scene.add(tcAny._gizmo);
      console.log('✅ Added TransformControls._gizmo to scene');
    }
    
    if (tcAny._plane && tcAny._plane.isObject3D) {
      scene.add(tcAny._plane);
      console.log('✅ Added TransformControls._plane to scene');
    }
    
    transformControlsRef.current = transformControls;
    
    console.log('✅ TransformControls initialized (size: 0.8, no default mode)');

    // When dragging transform controls, disable orbit controls
    transformControls.addEventListener('dragging-changed', (event) => {
      if (controls) {
        controls.enabled = !event.value;
      }
    });

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);
  };

  const cleanupThreeJS = () => {
    if (transformControlsRef.current) {
      const tcAny = transformControlsRef.current as any;
      
      // Remove TransformControls children from scene
      if (tcAny._root && sceneRef.current) {
        sceneRef.current.remove(tcAny._root);
      }
      if (tcAny._gizmo && sceneRef.current) {
        sceneRef.current.remove(tcAny._gizmo);
      }
      if (tcAny._plane && sceneRef.current) {
        sceneRef.current.remove(tcAny._plane);
      }
      
      transformControlsRef.current.detach();
      transformControlsRef.current.dispose();
    }
    if (modelRef.current && sceneRef.current) {
      sceneRef.current.remove(modelRef.current);
    }
    if (rendererRef.current && containerRef.current) {
      try {
        containerRef.current.removeChild(rendererRef.current.domElement);
      } catch (e) {
        // Element might already be removed
      }
      rendererRef.current.dispose();
    }
  };

  const loadModel = async (file: File) => {
    if (!sceneRef.current) return;

    setIsLoadingModel(true);
    const extension = file.name.split('.').pop()?.toLowerCase();

    try {
      if (extension === 'zip') {
        await loadZipModel(file);
      } else if (extension === 'obj') {
        await loadOBJModel(file);
      } else if (extension === 'stl') {
        await loadSTLModel(file);
      } else if (extension === 'ply') {
        await loadPLYModel(file);
      } else if (extension === '3mf') {
        await load3MFModel(file);
      } else if (extension === 'vrml' || extension === 'wrl') {
        await loadVRMLModel(file);
      }
    } catch (error) {
      console.error('Error loading model:', error);
      toast({
        title: "Model Loading Error",
        description: "Could not preview model, but file is uploaded successfully.",
        variant: "destructive",
        duration: 3000,
      });
    } finally {
      setIsLoadingModel(false);
    }
  };

  const loadZipModel = async (file: File) => {
    const zip = await JSZip.loadAsync(file);
    
    // Find OBJ file
    const objFile = Object.keys(zip.files).find(name => name.toLowerCase().endsWith('.obj'));
    const mtlFile = Object.keys(zip.files).find(name => name.toLowerCase().endsWith('.mtl'));
    
    if (!objFile) {
      throw new Error('No OBJ file found in ZIP');
    }

    // Extract OBJ content
    const objContent = await zip.files[objFile].async('string');

    // If MTL exists, load materials first
    if (mtlFile) {
      const mtlContent = await zip.files[mtlFile].async('string');
      
      // Extract textures as Blobs and create URLs
      const textureUrls: { [key: string]: string } = {};
      for (const [filename, zipEntry] of Object.entries(zip.files)) {
        if (!zipEntry.dir && /\.(jpg|jpeg|png|bmp|gif)$/i.test(filename)) {
          const blob = await zipEntry.async('blob');
          const url = URL.createObjectURL(blob);
          // Store with just the filename (no path)
          const basename = filename.split('/').pop() || filename;
          textureUrls[basename.toLowerCase()] = url;
        }
      }

      // Load MTL
      const mtlLoader = new MTLLoader();
      const materials = mtlLoader.parse(mtlContent, '');
      materials.preload();

      // Fix materials and apply textures
      for (const materialName in materials.materials) {
        const material = materials.materials[materialName] as THREE.MeshPhongMaterial;
        
        // CRITICAL FIX: If no diffuse color (Kd) is defined, set to white
        if (!material.color || material.color.r === 0 && material.color.g === 0 && material.color.b === 0) {
          material.color = new THREE.Color(1, 1, 1); // White
        }
        
        // Apply textures from ZIP
        // Check if material references a texture map
        const mtlLines = mtlContent.split('\n');
        for (const line of mtlLines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('map_Kd ')) {
            const textureName = trimmed.substring(7).trim();
            const basename = textureName.split('/').pop()?.toLowerCase() || textureName.toLowerCase();
            
            // Find matching texture URL
            if (textureUrls[basename]) {
              const texture = new THREE.TextureLoader().load(textureUrls[basename]);
              texture.colorSpace = THREE.SRGBColorSpace;
              material.map = texture;
              material.needsUpdate = true;
              console.log(`✅ Loaded texture: ${basename}`);
            } else {
              console.warn(`⚠️ Texture not found: ${basename}. Available:`, Object.keys(textureUrls));
            }
          }
        }
      }

      // Load OBJ with materials
      const objLoader = new OBJLoader();
      objLoader.setMaterials(materials);
      const object = objLoader.parse(objContent);
      addModelToScene(object);
    } else {
      // No MTL, just load OBJ
      const objLoader = new OBJLoader();
      const object = objLoader.parse(objContent);
      addModelToScene(object);
    }
  };

  const loadOBJModel = async (file: File) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const contents = e.target?.result;
      if (!contents) return;

      const objLoader = new OBJLoader();
      const object = objLoader.parse(contents as string);
      
      // Apply default material if no material
      object.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          if (!mesh.material || (Array.isArray(mesh.material) && mesh.material.length === 0)) {
            mesh.material = new THREE.MeshPhongMaterial({ 
              color: 0xff6b35,
              specular: 0x111111,
              shininess: 200 
            });
          }
        }
      });
      
      addModelToScene(object);
    };

    reader.readAsText(file);
  };

  const loadSTLModel = async (file: File) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const contents = e.target?.result;
      if (!contents) return;

      const loader = new STLLoader();
      const geometry = loader.parse(contents as ArrayBuffer);
      
      // Check if geometry has vertex colors
      const hasColors = geometry.attributes.color !== undefined;
      
      const material = new THREE.MeshPhongMaterial({ 
        color: hasColors ? 0xffffff : 0xff6b35,
        vertexColors: hasColors,
        specular: 0x111111,
        shininess: 200 
      });
      
      const mesh = new THREE.Mesh(geometry, material);
      addModelToScene(mesh);
    };

    reader.readAsArrayBuffer(file);
  };

  const loadPLYModel = async (file: File) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const contents = e.target?.result;
      if (!contents) return;

      const loader = new PLYLoader();
      const geometry = loader.parse(contents as ArrayBuffer);
      
      // PLY files often have vertex colors
      const hasColors = geometry.attributes.color !== undefined;
      
      const material = new THREE.MeshPhongMaterial({ 
        color: hasColors ? 0xffffff : 0xff6b35,
        vertexColors: hasColors,
        specular: 0x111111,
        shininess: 200 
      });
      
      const mesh = new THREE.Mesh(geometry, material);
      addModelToScene(mesh);
    };

    reader.readAsArrayBuffer(file);
  };

  const load3MFModel = async (file: File) => {
    const reader = new FileReader();
    
    reader.onload = async (e) => {
      const contents = e.target?.result;
      if (!contents) return;

      const loader = new ThreeMFLoader();
      const object = await loader.parse(contents as ArrayBuffer);
      
      // 3MF files can have colors and materials embedded
      // The loader handles this automatically
      addModelToScene(object);
      
      toast({
        title: "3MF Model Loaded!",
        description: "Your 3MF file is now visible with all colors and materials.",
        duration: 3000,
      });
    };

    reader.readAsArrayBuffer(file);
  };

  const loadVRMLModel = async (file: File) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const contents = e.target?.result;
      if (!contents) return;

      const loader = new VRMLLoader();
      const object = loader.parse(contents as string);
      
      // VRML files can have colors and materials
      // Apply better lighting for VRML models
      object.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          // VRML models often have their own materials, keep them
          if (!mesh.material) {
            mesh.material = new THREE.MeshPhongMaterial({ 
              color: 0xff6b35,
              specular: 0x111111,
              shininess: 200 
            });
          }
        }
      });
      
      addModelToScene(object);
      
      toast({
        title: "VRML Model Loaded!",
        description: "Your VRML file is now visible with all colors and materials.",
        duration: 3000,
      });
    };

    reader.readAsText(file);
  };

  const addModelToScene = (object: THREE.Object3D) => {
    if (!sceneRef.current || !cameraRef.current) return;

    // Remove old model if exists
    if (modelRef.current) {
      sceneRef.current.remove(modelRef.current);
      // Detach from transform controls
      if (transformControlsRef.current) {
        transformControlsRef.current.detach();
      }
    }

    modelRef.current = object;
    sceneRef.current.add(object);

    console.log('✅ Model added to scene');

    // Center and scale model FIRST
    const box = new THREE.Box3().setFromObject(object);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 3 / maxDim;
    object.scale.multiplyScalar(scale);

    box.setFromObject(object);
    box.getCenter(center);
    object.position.sub(center);

    console.log('📐 Model centered at:', object.position);

    // NOW attach transform controls AFTER model is centered
    if (transformControlsRef.current) {
      transformControlsRef.current.attach(object);
      console.log('🎯 TransformControls attached to centered model!');
    }

    // Adjust camera
    cameraRef.current.position.set(5, 5, 5);
    cameraRef.current.lookAt(0, 0, 0);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const handlePathSelection = (path: PathType) => {
    setSelectedPath(path);
    setUploadedFile(null);
    setPreviewUrl("");
    setSelectedSize("");
    setCustomSize("");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileExtension = file.name.split('.').pop()?.toLowerCase();

    // Validate based on selected path
    if (selectedPath === '3d') {
      const valid3DExtensions = ['stl', 'obj', 'ply', '3mf', 'vrml', 'wrl', 'zip'];
      if (!fileExtension || !valid3DExtensions.includes(fileExtension)) {
        toast({
          title: "Invalid File Type",
          description: "Please upload STL, OBJ, PLY, 3MF, VRML, WRL, or ZIP file",
          variant: "destructive",
          duration: 4000,
        });
        return;
      }
    } else if (selectedPath === 'image') {
      const validImageExtensions = ['png', 'jpg', 'jpeg', 'webp'];
      if (!fileExtension || !validImageExtensions.includes(fileExtension)) {
        toast({
          title: "Invalid File Type",
          description: "Please upload PNG, JPG, or WEBP image",
          variant: "destructive",
          duration: 4000,
        });
        return;
      }
    }

    // Check file size (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Maximum file size is 50MB",
        variant: "destructive",
        duration: 4000,
      });
      return;
    }

    setUploadedFile(file);

    // Create preview for images
    if (selectedPath === 'image') {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl("");
    }

    toast({
      title: "File Uploaded Successfully!",
      description: `${file.name} is ready`,
      duration: 3000,
    });
  };

  const handleSendInfo = () => {
    if (!uploadedFile) {
      toast({
        title: "Missing File",
        description: "Please upload a file",
        variant: "destructive",
        duration: 3000,
      });
      return;
    }

    const finalSize = selectedSize === 'custom' ? `${customSize}cm` : selectedSize;

    if (!finalSize || (selectedSize === 'custom' && !customSize)) {
      toast({
        title: "Missing Size",
        description: "Please select or enter a size",
        variant: "destructive",
        duration: 3000,
      });
      return;
    }

    if (!isAuthenticated) {
      setShowLoginPrompt(true);
      return;
    }

    console.log('Custom Order Info:', {
      user: user?.email,
      path: selectedPath,
      fileName: uploadedFile.name,
      size: finalSize,
      timestamp: new Date().toISOString()
    });

    setShowConfirmation(true);
  };

  const handleReset = () => {
    setSelectedPath(null);
    setUploadedFile(null);
    setPreviewUrl("");
    setSelectedSize("");
    setCustomSize("");
    setShowConfirmation(false);
  };

  const finalSize = selectedSize === 'custom' ? `${customSize}cm` : selectedSize;
  const isZipFile = uploadedFile?.name.toLowerCase().endsWith('.zip');

  // Path Selection Screen
  if (!selectedPath) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-center mb-16">
              <h1 className="text-5xl font-heading font-bold text-[#492c28] mb-4">
                Custom 3D Printing
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Choose how you want to get started
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Option 1: Have 3D Model */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer"
                onClick={() => handlePathSelection('3d')}
              >
                <div className="bg-white rounded-3xl p-10 border-2 border-gray-200 hover:border-primary hover:shadow-2xl transition-all h-full">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <FiBox className="w-10 h-10 text-primary" />
                  </div>
                  <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4 text-center">
                    I Have a 3D Model
                  </h2>
                  <p className="text-muted-foreground text-center mb-6">
                    Upload your 3D file and we'll print it exactly as you designed
                  </p>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <FiCheck className="text-green-500 flex-shrink-0" />
                      Supports: STL, OBJ, PLY, 3MF, VRML
                    </li>
                    <li className="flex items-center gap-2">
                      <FiPackage className="text-green-500 flex-shrink-0" />
                      ZIP files with textures supported
                    </li>
                    <li className="flex items-center gap-2">
                      <FiCheck className="text-green-500 flex-shrink-0" />
                      Full-color preview with materials
                    </li>
                    <li className="flex items-center gap-2">
                      <FiCheck className="text-green-500 flex-shrink-0" />
                      Rotate and zoom to inspect
                    </li>
                  </ul>
                  <Button className="w-full mt-8 h-12 rounded-full bg-primary hover:bg-primary/90">
                    Continue with 3D Model
                  </Button>
                </div>
              </motion.div>

              {/* Option 2: Don't Have 3D Model */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer"
                onClick={() => handlePathSelection('image')}
              >
                <div className="bg-white rounded-3xl p-10 border-2 border-gray-200 hover:border-primary hover:shadow-2xl transition-all h-full">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <FiImage className="w-10 h-10 text-primary" />
                  </div>
                  <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4 text-center">
                    I Don't Have a 3D Model
                  </h2>
                  <p className="text-muted-foreground text-center mb-6">
                    No problem! Upload an image and we'll create a 3D model for you
                  </p>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <FiCheck className="text-green-500 flex-shrink-0" />
                      Upload PNG, JPG, or WEBP images
                    </li>
                    <li className="flex items-center gap-2">
                      <FiCheck className="text-green-500 flex-shrink-0" />
                      We'll convert to 3D model
                    </li>
                    <li className="flex items-center gap-2">
                      <FiCheck className="text-green-500 flex-shrink-0" />
                      Professional 3D modeling service
                    </li>
                    <li className="flex items-center gap-2">
                      <FiCheck className="text-green-500 flex-shrink-0" />
                      Choose any custom size
                    </li>
                  </ul>
                  <Button className="w-full mt-8 h-12 rounded-full bg-primary hover:bg-primary/90">
                    Continue with Image
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  // Upload & Customization Screen
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Back Button */}
          <Button
            variant="outline"
            onClick={handleReset}
            className="mb-8"
          >
            ← Back to Options
          </Button>

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-heading font-bold text-[#492c28] mb-4">
              {selectedPath === '3d' ? 'Upload Your 3D Model' : 'Upload Your Image'}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {selectedPath === '3d' 
                ? 'Upload your 3D file (including ZIP with textures) and customize the size'
                : 'Upload your image and we\'ll create a 3D model for you'
              }
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Side - Upload & Preview */}
            <div className="space-y-6">
              {/* File Upload */}
              <div className="bg-white rounded-3xl p-8 border border-border/50">
                <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-6">
                  {uploadedFile ? 'Uploaded File' : 'Upload File'}
                </h2>

                {!uploadedFile ? (
                  <label className="block cursor-pointer">
                    <input
                      type="file"
                      accept={selectedPath === '3d' ? '.stl,.obj,.ply,.3mf,.vrml,.wrl,.zip' : '.png,.jpg,.jpeg,.webp'}
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <div className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center hover:border-primary hover:bg-primary/5 transition-all">
                      <FiUpload className="w-16 h-16 text-primary mx-auto mb-4" />
                      <p className="text-lg font-bold text-[#492c28] mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">
                        {selectedPath === '3d' 
                          ? 'STL, OBJ, PLY, 3MF, VRML, WRL, ZIP (Max 50MB)'
                          : 'PNG, JPG, WEBP (Max 50MB)'
                        }
                      </p>
                      <div className="flex flex-wrap justify-center gap-2 mt-4">
                        {selectedPath === '3d' ? (
                          <>
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">.STL</span>
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">.OBJ</span>
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">.PLY</span>
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">.3MF</span>
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">.VRML</span>
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">.ZIP</span>
                          </>
                        ) : (
                          <>
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">.PNG</span>
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">.JPG</span>
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">.WEBP</span>
                          </>
                        )}
                      </div>
                    </div>
                  </label>
                ) : (
                  <div className="space-y-4">
                    {/* File Info */}
                    <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                            {isZipFile ? <FiPackage className="w-6 h-6 text-green-600" /> : <FiCheck className="w-6 h-6 text-green-600" />}
                          </div>
                          <div>
                            <p className="font-bold text-green-900">{uploadedFile.name}</p>
                            <p className="text-sm text-green-700">
                              {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                              {isZipFile && " (with textures)"}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setUploadedFile(null);
                            setPreviewUrl("");
                          }}
                          className="w-10 h-10 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center transition-colors"
                        >
                          <FiX className="w-5 h-5 text-red-600" />
                        </button>
                      </div>
                    </div>

                    {/* Preview */}
                    <div className="bg-gray-50 rounded-2xl p-4 min-h-[400px] flex items-center justify-center relative">
                      {isLoadingModel && (
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10 rounded-2xl">
                          <div className="text-center">
                            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-gray-600 font-medium">Loading model...</p>
                          </div>
                        </div>
                      )}
                      
                      {selectedPath === '3d' ? (
                        <div className="w-full h-[400px] relative" ref={containerRef}>
                          {/* Three.js canvas will be inserted here */}
                          
                          {/* Maya-style Viewport Controls - Top Right Corner */}
                          {uploadedFile && (
                            <div className="absolute top-2 right-2 flex flex-col gap-1 z-20">
                              {/* Orbit Tool (Default) */}
                              <button
                                className={`w-10 h-10 rounded-lg shadow-md flex items-center justify-center transition-all hover:scale-110 border ${
                                  activeTool === "orbit"
                                    ? "bg-white text-gray-700 border-gray-300" // Neutral white when active
                                    : "bg-white/90 hover:bg-white text-gray-700 border-gray-200"
                                } group`}
                                title="Orbit View (Default - Drag to rotate view)"
                                onClick={() => {
                                  setActiveTool("orbit");
                                  toast({
                                    title: "Orbit Mode",
                                    description: "Drag to rotate camera around model",
                                    duration: 2000,
                                  });
                                }}
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                </svg>
                              </button>

                              {/* Rotate Tool */}
                              <button
                                className={`w-10 h-10 rounded-lg shadow-md flex items-center justify-center transition-all hover:scale-110 border ${
                                  activeTool === "rotate"
                                    ? "bg-primary text-white border-primary"
                                    : "bg-white/90 hover:bg-white text-gray-700 border-gray-200"
                                } group`}
                                title="Rotate Object (Shows rotation circles)"
                                onClick={() => {
                                  setActiveTool("rotate");
                                  toast({
                                    title: "Rotate Tool Active",
                                    description: "Drag the colored circles to rotate object",
                                    duration: 2000,
                                  });
                                }}
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                              </button>

                              {/* Pan Tool */}
                              <button
                                className={`w-10 h-10 rounded-lg shadow-md flex items-center justify-center transition-all hover:scale-110 border ${
                                  activeTool === "pan"
                                    ? "bg-primary text-white border-primary"
                                    : "bg-white/90 hover:bg-white text-gray-700 border-gray-200"
                                } group`}
                                title="Move Object (Shows 3 arrows)"
                                onClick={() => {
                                  setActiveTool("pan");
                                  toast({
                                    title: "Move Tool Active",
                                    description: "Drag the colored arrows to move object",
                                    duration: 2000,
                                  });
                                }}
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                                </svg>
                              </button>

                              {/* Zoom Tool */}
                              <button
                                className={`w-10 h-10 rounded-lg shadow-md flex items-center justify-center transition-all hover:scale-110 border ${
                                  activeTool === "zoom"
                                    ? "bg-primary text-white border-primary"
                                    : "bg-white/90 hover:bg-white text-gray-700 border-gray-200"
                                } group`}
                                title="Scale Object (Shows 3 boxes)"
                                onClick={() => {
                                  setActiveTool("zoom");
                                  toast({
                                    title: "Scale Tool Active",
                                    description: "Drag the colored boxes to scale object",
                                    duration: 2000,
                                  });
                                }}
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                </svg>
                              </button>

                              {/* Divider */}
                              <div className="h-px bg-gray-300 my-1"></div>

                              {/* Reset View */}
                              <button
                                className="w-10 h-10 bg-white/90 hover:bg-primary rounded-lg shadow-md flex items-center justify-center transition-all hover:scale-110 border border-gray-200 group"
                                title="Reset Everything"
                                onClick={() => {
                                  if (cameraRef.current && controlsRef.current && modelRef.current) {
                                    cameraRef.current.position.set(5, 5, 5);
                                    cameraRef.current.lookAt(0, 0, 0);
                                    controlsRef.current.target.set(0, 0, 0);
                                    controlsRef.current.update();
                                    modelRef.current.position.set(0, 0, 0);
                                    modelRef.current.rotation.set(0, 0, 0);
                                    modelRef.current.scale.set(1, 1, 1);
                                    
                                    // Hide transform controls and switch to orbit
                                    if (transformControlsRef.current) {
                                      transformControlsRef.current.enabled = false;
                                      transformControlsRef.current.visible = false;
                                    }
                                    setActiveTool("orbit");
                                    
                                    toast({
                                      title: "Reset Complete",
                                      description: "Object and camera returned to default",
                                      duration: 2000,
                                    });
                                  }
                                }}
                              >
                                <svg className="w-5 h-5 text-gray-700 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                </svg>
                              </button>
                            </div>
                          )}

                          {/* Controls Hint - Bottom Left */}
                          {uploadedFile && (
                            <div className="absolute bottom-2 left-2 bg-black/70 text-white px-3 py-2 rounded-lg text-xs z-20">
                              <div className="flex flex-col gap-1">
                                {activeTool === "orbit" && (
                                  <>
                                    <div className="font-bold text-white">🌍 Orbit Mode (Default)</div>
                                    <div>🖱️ Drag: Rotate View</div>
                                    <div>🖱️ Right Drag: Pan View</div>
                                    <div>🖱️ Scroll: Zoom View</div>
                                  </>
                                )}
                                {activeTool === "rotate" && (
                                  <>
                                    <div className="font-bold text-yellow-300">🔄 Rotate Tool</div>
                                    <div className="text-red-400">● Drag RED circle = Rotate X</div>
                                    <div className="text-green-400">● Drag GREEN circle = Rotate Y</div>
                                    <div className="text-blue-400">● Drag BLUE circle = Rotate Z</div>
                                  </>
                                )}
                                {activeTool === "pan" && (
                                  <>
                                    <div className="font-bold text-yellow-300">✋ Move Tool</div>
                                    <div className="text-red-400">→ Drag RED arrow = Move X</div>
                                    <div className="text-green-400">↑ Drag GREEN arrow = Move Y</div>
                                    <div className="text-blue-400">→ Drag BLUE arrow = Move Z</div>
                                  </>
                                )}
                                {activeTool === "zoom" && (
                                  <>
                                    <div className="font-bold text-yellow-300">🔍 Scale Tool</div>
                                    <div className="text-red-400">■ Drag RED box = Scale X</div>
                                    <div className="text-green-400">■ Drag GREEN box = Scale Y</div>
                                    <div className="text-blue-400">■ Drag BLUE box = Scale Z</div>
                                    <div className="text-gray-300">■ Drag WHITE center = Scale All</div>
                                  </>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : previewUrl ? (
                        <div className="w-full">
                          <img
                            src={previewUrl}
                            alt="Preview"
                            className="max-w-full max-h-[500px] object-contain rounded-xl mx-auto shadow-lg"
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Size Selection */}
            <div className="space-y-6">
              {/* Size Selection */}
              <div className="bg-white rounded-3xl p-8 border border-border/50">
                <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-6">
                  Select Size
                </h2>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  {PRESET_SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      disabled={!uploadedFile}
                      className={`p-6 rounded-2xl border-2 transition-all ${
                        selectedSize === size
                          ? "border-primary bg-primary/5 scale-105"
                          : "border-gray-200 hover:border-primary/50"
                      } ${!uploadedFile ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <p className="text-3xl font-bold text-[#492c28]">{size}</p>
                    </button>
                  ))}
                </div>

                {/* Custom Size Option */}
                <div className="mt-6">
                  <button
                    onClick={() => setSelectedSize('custom')}
                    disabled={!uploadedFile}
                    className={`w-full p-6 rounded-2xl border-2 transition-all mb-4 ${
                      selectedSize === 'custom'
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-primary/50"
                    } ${!uploadedFile ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    <p className="text-2xl font-bold text-[#492c28]">Custom Size</p>
                  </button>

                  {selectedSize === 'custom' && (
                    <div className="space-y-3">
                      <label className="block">
                        <span className="text-sm font-medium text-[#492c28] mb-2 block">
                          Enter size in centimeters
                        </span>
                        <div className="flex gap-2">
                          <Input
                            type="number"
                            placeholder="e.g., 25"
                            value={customSize}
                            onChange={(e) => setCustomSize(e.target.value)}
                            className="text-lg"
                          />
                          <div className="px-4 py-2 bg-gray-100 rounded-lg flex items-center">
                            <span className="font-bold text-gray-700">cm</span>
                          </div>
                        </div>
                      </label>
                    </div>
                  )}
                </div>

                {!uploadedFile && (
                  <p className="text-sm text-muted-foreground text-center mt-6">
                    Upload a file first to select size
                  </p>
                )}
              </div>

              {/* Summary & Send */}
              <div className="bg-gradient-to-br from-primary to-[#ff8c42] rounded-3xl p-8 text-white">
                <h3 className="text-xl font-heading font-bold mb-6">Order Summary</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span className="font-bold">
                      {selectedPath === '3d' ? '3D Model' : 'Image to 3D'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>File:</span>
                    <span className="font-bold">
                      {uploadedFile ? uploadedFile.name.substring(0, 20) + '...' : 'Not uploaded'}
                    </span>
                  </div>
                  {isZipFile && (
                    <div className="flex justify-between text-sm">
                      <span>Format:</span>
                      <span className="font-bold">ZIP with textures</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Size:</span>
                    <span className="font-bold">{finalSize || 'Not selected'}</span>
                  </div>
                  <div className="h-px bg-white/20 my-4" />
                  <div className="text-sm text-white/80 text-center py-3 bg-white/10 rounded-lg">
                    Price will be quoted within 24 hours
                  </div>
                </div>

                <Button
                  onClick={handleSendInfo}
                  disabled={!uploadedFile || !finalSize}
                  size="lg"
                  className="w-full h-14 bg-white text-primary hover:bg-white/90 rounded-full font-bold"
                >
                  <FiSend className="mr-2" />
                  Send Info
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Login Prompt Dialog */}
      <Dialog open={showLoginPrompt} onOpenChange={setShowLoginPrompt}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto mb-4 w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
              <FiBox className="w-10 h-10 text-primary" />
            </div>
            <DialogTitle className="text-center text-2xl">
              Login Required
            </DialogTitle>
            <DialogDescription className="text-center text-base pt-4">
              <p className="mb-4">
                Please login or create an account to send your custom order request.
              </p>
              <p className="text-sm text-muted-foreground">
                Don't worry! Your file and selections are saved temporarily.
              </p>
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={() => {
                setShowLoginPrompt(false);
                setLocation('/login');
              }}
              className="flex-1 bg-[#FF6B35] hover:bg-[#e55a2b]"
            >
              Login
            </Button>
            <Button
              onClick={() => {
                setShowLoginPrompt(false);
                setLocation('/register');
              }}
              variant="outline"
              className="flex-1"
            >
              Register
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <FiCheck className="w-10 h-10 text-green-600" />
            </div>
            <DialogTitle className="text-center text-2xl">
              Information Received!
            </DialogTitle>
            <DialogDescription className="text-center text-base pt-4">
              <p className="mb-4">
                We have received your information. Our designer/executive will contact you
                <strong> within 24 hours</strong> via email or WhatsApp regarding the order and
                price.
              </p>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mt-4">
                <p className="text-sm text-[#492c28]">
                  <strong>Your Details:</strong>
                  <br />
                  Email: {user?.email}
                  <br />
                  Type: {selectedPath === '3d' ? '3D Model' : 'Image to 3D'}
                  <br />
                  File: {uploadedFile?.name}
                  <br />
                  Size: {finalSize}
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button
              onClick={handleReset}
              variant="outline"
              className="flex-1"
            >
              New Request
            </Button>
            <Button
              onClick={() => setLocation('/products')}
              className="flex-1 bg-[#FF6B35] hover:bg-[#e55a2b]"
            >
              Browse Products
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}