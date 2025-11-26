import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Sphere, Cone, Cylinder, Text } from '@react-three/drei';
import { useHome } from '../context/HomeContext';
import House3DFallback from './House3DFallback';

// Smart Gadget Components
const SmartLight = ({ position }) => (
  <group position={position}>
    <Sphere args={[0.15, 16, 16]} position={[0, 0, 0]}>
      <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.5} />
    </Sphere>
    <Cone args={[0.1, 0.2, 8]} position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}>
      <meshStandardMaterial color="#FFA500" />
    </Cone>
    {/* Light glow */}
    <pointLight position={[0, 0, 0]} intensity={0.5} distance={2} color="#FFD700" />
  </group>
);

const SmartAC = ({ position }) => (
  <group position={position}>
    <Box args={[0.4, 0.25, 0.15]}>
      <meshStandardMaterial color="#E0E0E0" metalness={0.6} roughness={0.3} />
    </Box>
    <Box args={[0.35, 0.05, 0.12]} position={[0, -0.15, 0.02]}>
      <meshStandardMaterial color="#90CAF9" />
    </Box>
  </group>
);

const SmartFan = ({ position }) => {
  const fanRef = useRef();
  
  useFrame(() => {
    if (fanRef.current) {
      fanRef.current.rotation.y += 0.1;
    }
  });

  return (
    <group position={position}>
      <Cylinder args={[0.05, 0.05, 0.3]} rotation={[0, 0, 0]}>
        <meshStandardMaterial color="#666666" />
      </Cylinder>
      <group ref={fanRef} position={[0, -0.15, 0]}>
        {[0, 120, 240].map((angle) => (
          <Box
            key={angle}
            args={[0.6, 0.05, 0.15]}
            position={[
              Math.cos((angle * Math.PI) / 180) * 0.3,
              0,
              Math.sin((angle * Math.PI) / 180) * 0.3,
            ]}
            rotation={[0, (angle * Math.PI) / 180, 0]}
          >
            <meshStandardMaterial color="#8B4513" />
          </Box>
        ))}
      </group>
    </group>
  );
};

const SmartPlug = ({ position }) => (
  <group position={position}>
    <Box args={[0.15, 0.15, 0.08]}>
      <meshStandardMaterial color="#FFFFFF" />
    </Box>
    <Sphere args={[0.03, 8, 8]} position={[-0.04, 0.02, 0.05]}>
      <meshStandardMaterial color="#333333" />
    </Sphere>
    <Sphere args={[0.03, 8, 8]} position={[0.04, 0.02, 0.05]}>
      <meshStandardMaterial color="#333333" />
    </Sphere>
  </group>
);

const SmartMeter = ({ position }) => (
  <group position={position}>
    <Box args={[0.3, 0.4, 0.1]}>
      <meshStandardMaterial color="#424242" />
    </Box>
    <Box args={[0.25, 0.15, 0.02]} position={[0, 0.05, 0.06]}>
      <meshStandardMaterial color="#00FF00" emissive="#00FF00" emissiveIntensity={0.3} />
    </Box>
  </group>
);

const Appliance = ({ type, position }) => {
  switch (type) {
    case 'AC':
      return <SmartAC position={position} />;
    case 'Fridge':
      return (
        <Box args={[0.5, 0.8, 0.5]} position={position}>
          <meshStandardMaterial color="#CCCCCC" metalness={0.7} roughness={0.2} />
        </Box>
      );
    case 'Washing Machine':
      return (
        <group position={position}>
          <Box args={[0.5, 0.5, 0.5]}>
            <meshStandardMaterial color="#FFFFFF" />
          </Box>
          <Cylinder args={[0.15, 0.15, 0.02]} position={[0, 0.15, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#87CEEB" transparent opacity={0.5} />
          </Cylinder>
        </group>
      );
    case 'Geyser':
      return (
        <Cylinder args={[0.2, 0.2, 0.5]} position={position}>
          <meshStandardMaterial color="#D4AF37" metalness={0.8} roughness={0.2} />
        </Cylinder>
      );
    default:
      return null;
  }
};

const Room = ({ position, size, label, gadgets = [], appliances = [] }) => (
  <group position={position}>
    {/* Floor */}
    <Box args={[size[0], 0.1, size[2]]} position={[0, 0, 0]}>
      <meshStandardMaterial color="#DEB887" />
    </Box>
    
    {/* Walls */}
    <Box args={[0.1, 2, size[2]]} position={[-size[0] / 2, 1, 0]}>
      <meshStandardMaterial color="#F5F5DC" />
    </Box>
    <Box args={[0.1, 2, size[2]]} position={[size[0] / 2, 1, 0]}>
      <meshStandardMaterial color="#F5F5DC" />
    </Box>
    <Box args={[size[0], 2, 0.1]} position={[0, 1, -size[2] / 2]}>
      <meshStandardMaterial color="#F5F5DC" />
    </Box>
    <Box args={[size[0], 2, 0.1]} position={[0, 1, size[2] / 2]}>
      <meshStandardMaterial color="#F5F5DC" />
    </Box>

    {/* Room Label */}
    <Text
      position={[0, 2.5, 0]}
      fontSize={0.3}
      color="#2E7D32"
      anchorX="center"
      anchorY="middle"
    >
      {label}
    </Text>

    {/* Gadgets */}
    {gadgets.map((gadget, index) => {
      const gadgetPosition = [
        (Math.random() - 0.5) * (size[0] - 1),
        2,
        (Math.random() - 0.5) * (size[2] - 1),
      ];

      switch (gadget) {
        case 'Smart Lights':
          return <SmartLight key={index} position={gadgetPosition} />;
        case 'Smart AC':
          return <SmartAC key={index} position={[0, 1.5, -size[2] / 2 + 0.2]} />;
        case 'Smart Fan':
          return <SmartFan key={index} position={[0, 2, 0]} />;
        case 'Smart Plugs':
          return <SmartPlug key={index} position={[size[0] / 2 - 0.2, 0.5, (Math.random() - 0.5) * size[2]]} />;
        case 'Smart Meter':
          return <SmartMeter key={index} position={[-size[0] / 2 + 0.15, 1, size[2] / 2 - 0.15]} />;
        default:
          return null;
      }
    })}

    {/* Appliances */}
    {appliances.map((appliance, index) => {
      const appliancePosition = [
        (Math.random() - 0.5) * (size[0] - 1.5),
        0.5,
        (Math.random() - 0.5) * (size[2] - 1.5),
      ];
      return <Appliance key={`app-${index}`} type={appliance} position={appliancePosition} />;
    })}
  </group>
);

const House = () => {
  const { homeData } = useHome();
  const { homeType, gadgets, appliances } = homeData;

  const getRoomLayout = () => {
    switch (homeType) {
      case '1 BHK':
        return [
          { label: 'Bedroom', position: [0, 0, 0], size: [4, 2, 4] },
          { label: 'Kitchen', position: [5, 0, 0], size: [3, 2, 3] },
        ];
      case '2 BHK':
        return [
          { label: 'Bedroom 1', position: [-5, 0, 0], size: [4, 2, 4] },
          { label: 'Bedroom 2', position: [5, 0, 0], size: [4, 2, 4] },
          { label: 'Living Room', position: [0, 0, -5], size: [5, 2, 4] },
          { label: 'Kitchen', position: [0, 0, 5], size: [3, 2, 3] },
        ];
      case '3 BHK':
        return [
          { label: 'Bedroom 1', position: [-6, 0, -5], size: [4, 2, 4] },
          { label: 'Bedroom 2', position: [6, 0, -5], size: [4, 2, 4] },
          { label: 'Bedroom 3', position: [-6, 0, 5], size: [4, 2, 3.5] },
          { label: 'Living Room', position: [3, 0, 5], size: [6, 2, 5] },
          { label: 'Kitchen', position: [0, 0, -5], size: [3, 2, 3] },
        ];
      case 'Duplex':
        return [
          // Ground Floor
          { label: 'Living Room', position: [0, 0, 0], size: [6, 2, 5] },
          { label: 'Kitchen', position: [7, 0, 0], size: [3, 2, 3] },
          // First Floor
          { label: 'Bedroom 1', position: [-5, 3, 0], size: [4, 2, 4] },
          { label: 'Bedroom 2', position: [5, 3, 0], size: [4, 2, 4] },
        ];
      default:
        return [{ label: 'Room', position: [0, 0, 0], size: [4, 2, 4] }];
    }
  };

  const rooms = getRoomLayout();

  return (
    <group>
      {rooms.map((room, index) => (
        <Room
          key={index}
          position={room.position}
          size={room.size}
          label={room.label}
          gadgets={index === 0 ? gadgets : []} // Add gadgets to first room
          appliances={index === 0 ? appliances : []} // Add appliances to first room
        />
      ))}
    </group>
  );
};

const House3DModel = () => {
  const [webglSupported, setWebglSupported] = useState(true);
  const [canvasError, setCanvasError] = useState(false);

  useEffect(() => {
    // Check WebGL support
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      setWebglSupported(false);
    }
  }, []);

  // If WebGL is not supported or Canvas errored, show fallback
  if (!webglSupported || canvasError) {
    return <House3DFallback />;
  }

  return (
    <div className="w-full h-[600px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-sky-100 to-blue-200">
      <Canvas 
        camera={{ position: [15, 15, 15], fov: 50 }}
        onCreated={(state) => {
          // Canvas created successfully
          console.log('3D Canvas created successfully');
        }}
        onError={(error) => {
          console.error('Canvas error:', error);
          setCanvasError(true);
        }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 15, -10]} angle={0.3} intensity={0.5} />
        <House />
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={40}
        />
        <gridHelper args={[50, 50, '#2E7D32', '#A5D6A7']} />
      </Canvas>
    </div>
  );
};

export default House3DModel;

