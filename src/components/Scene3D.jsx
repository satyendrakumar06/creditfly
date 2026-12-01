import { useEffect, useRef, useState } from 'react'; import { Canvas, useFrame } from '@react-three/fiber';
import { Quaternion, Vector3 } from 'three';
// Lightweight decorative 3D: a few floating shapes in the Creditfly green palette. Pauses off-screen.
function Shape({ kind, color, pos, s, speed }) {
    const r = useRef(); useFrame(({ clock }) => { const t = clock.elapsedTime * speed; if (!r.current) return; r.current.rotation.x = t * .5; r.current.rotation.y = t * .8; r.current.position.y = pos[1] + Math.sin(t * 1.3) * .3 });
    return <mesh ref={r} position={pos} scale={s}>{kind === 'ring' ? <torusGeometry args={[1, .3, 20, 48]} /> : kind === 'ico' ? <icosahedronGeometry args={[1, 0]} /> : kind === 'cap' ? <capsuleGeometry args={[.5, 1, 6, 16]} /> : <sphereGeometry args={[1, 24, 24]} />}<meshStandardMaterial color={color} roughness={.28} metalness={.25} flatShading={kind === 'ico'} /></mesh>
}
const SHAPES = [['ring', '#008E5E', [-4.2, 1.6, -1], .9, .5], ['ico', '#5EDDA7', [4.4, 2.1, -2], .8, .4], ['sph', '#2F7455', [3.6, -2.1, 0], .7, .6], ['cap', '#008E5E', [-3.6, -2.3, -1], .45, .55], ['ring', '#5EDDA7', [0.4, 3.2, -3], .55, .35], ['sph', '#5EDDA7', [-1.2, -3, -2], .4, .7]];
export default function Scene3D({ count = 6, variant = 'abstract' }) {
    const ref = useRef(null); const [vis, setVis] = useState(true);
    useEffect(() => { const el = ref.current; if (!el || !('IntersectionObserver' in window)) return; const o = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: 0 }); o.observe(el); return () => o.disconnect() }, []);
    const small = typeof innerWidth === 'number' && innerWidth < 768;
    return <div ref={ref} className="absolute inset-0 pointer-events-none" aria-hidden="true"><Canvas frameloop={vis ? (small ? 'demand' : 'always') : 'never'} dpr={[1, small ? 1.25 : 1.75]} camera={{ position: [0, 0, 8], fov: 42 }} gl={{ alpha: true, antialias: !small, powerPreference: 'low-power' }}>
        <ambientLight intensity={.95} /><directionalLight position={[4, 5, 5]} intensity={1.5} /><directionalLight position={[-5, -2, 3]} color="#5EDDA7" intensity={.9} />
        {variant === 'finance'
            ? <FinanceBackdrop />
            : variant === 'financeCore'
                ? <group scale={.76}><FinanceIllustration /></group>
                : variant === 'network'
                    ? <FinanceNetwork />
                : SHAPES.slice(0, small ? Math.min(count, 4) : count).map(([k, c, p, s, sp], i) => <Shape key={i} kind={k} color={c} pos={p} s={s} speed={sp} />)}</Canvas></div>
}

function BankBuilding({ position = [0, -.2, 0], scale = 1, opacity = 1 }) {
    return <group position={position} scale={scale}>
        <mesh position={[0, -1.05, 0]}><boxGeometry args={[2.9, .28, 1.2]} /><meshStandardMaterial color="#008E5E" roughness={.35} transparent opacity={opacity} /></mesh>
        <mesh position={[0, -.88, 0]}><boxGeometry args={[2.55, .12, 1]} /><meshStandardMaterial color="#5EDDA7" roughness={.35} transparent opacity={opacity} /></mesh>
        {[-.88, -.3, .3, .88].map(x => <mesh key={x} position={[x, -.12, .05]}>
            <cylinderGeometry args={[.105, .13, 1.35, 16]} /><meshStandardMaterial color="#8BEFC7" metalness={.12} roughness={.3} transparent opacity={opacity} />
        </mesh>)}
        <mesh position={[0, .61, 0]}><boxGeometry args={[2.35, .2, 1.05]} /><meshStandardMaterial color="#008E5E" roughness={.35} transparent opacity={opacity} /></mesh>
        <mesh position={[0, 1.08, 0]}><cylinderGeometry args={[.01, 1.52, .78, 4]} /><meshStandardMaterial color="#5EDDA7" roughness={.32} transparent opacity={opacity} /></mesh>
    </group>
}

function PaymentCard({ position = [2.05, .18, .4], scale = 1, opacity = 1 }) {
    return <group position={position} scale={scale} rotation={[.12, -.28, -.16]}>
        <mesh><boxGeometry args={[1.7, 1.08, .11]} /><meshStandardMaterial color="#2F7455" metalness={.22} roughness={.3} transparent opacity={opacity} /></mesh>
        <mesh position={[-.48, .2, .065]}><boxGeometry args={[.32, .24, .025]} /><meshStandardMaterial color="#8BEFC7" metalness={.15} roughness={.28} transparent opacity={opacity} /></mesh>
        <mesh position={[0, -.22, .066]}><boxGeometry args={[1.22, .055, .02]} /><meshStandardMaterial color="#5EDDA7" roughness={.3} transparent opacity={opacity} /></mesh>
        <mesh position={[.48, -.39, .066]}><boxGeometry args={[.26, .055, .02]} /><meshStandardMaterial color="#8BEFC7" roughness={.3} transparent opacity={opacity} /></mesh>
    </group>
}

function CoinStack({ position, count }) {
    return <group position={position}>{Array.from({ length: count }, (_, i) => <mesh key={i} position={[0, i * .16, 0]}>
        <cylinderGeometry args={[.36, .36, .13, 32]} /><meshStandardMaterial color={i % 2 ? '#5EDDA7' : '#008E5E'} metalness={.32} roughness={.28} />
    </mesh>)}</group>
}

function FinanceIllustration() {
    const ref = useRef(null);
    useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = Math.sin(clock.elapsedTime * .35) * .08 });
    return <group ref={ref}>
        <mesh position={[0, 0, -1.2]} rotation={[1.12, 0, 0]}>
            <torusGeometry args={[3.5, .018, 8, 96]} />
            <meshBasicMaterial color="#5EDDA7" transparent opacity={.45} />
        </mesh>
        <BankBuilding />
        <PaymentCard />
        <CoinStack position={[-2.15, -.96, .25]} count={4} />
        <CoinStack position={[-2.75, -.96, .15]} count={2} />
    </group>
}

function FloatingFinance({ children, position, speed = .45, rotate = .08 }) {
    const ref = useRef(null);
    useFrame(({ clock }) => {
        if (!ref.current) return;
        const time = clock.elapsedTime * speed;
        ref.current.position.y = position[1] + Math.sin(time) * .16;
        ref.current.rotation.y = Math.sin(time * .7) * rotate;
    });
    return <group ref={ref} position={position}>{children}</group>;
}

function PayrollPeople() {
    return <group>
        {[-.42, 0, .42].map((x, i) => <group key={x} position={[x, 0, i === 1 ? .12 : 0]} scale={i === 1 ? 1 : .82}>
            <mesh position={[0, .45, 0]}><sphereGeometry args={[.2, 20, 20]} /><meshStandardMaterial color="#8BEFC7" transparent opacity={.62} /></mesh>
            <mesh position={[0, .03, 0]}><capsuleGeometry args={[.17, .42, 4, 10]} /><meshStandardMaterial color={i === 1 ? '#008E5E' : '#5EDDA7'} transparent opacity={.58} /></mesh>
        </group>)}
    </group>
}

function FinanceBackdrop() {
    return <group>
        <mesh position={[0, 0, -3]} rotation={[1.12, 0, 0]} scale={[1.7, .72, 1]}>
            <torusGeometry args={[3.5, .012, 8, 96]} />
            <meshBasicMaterial color="#5EDDA7" transparent opacity={.18} />
        </mesh>
        <FloatingFinance position={[-4.8, 1.7, -1.6]} speed={.34} rotate={.04}>
            <BankBuilding position={[0, -.15, 0]} scale={.48} opacity={.52} />
        </FloatingFinance>
        <FloatingFinance position={[4.7, 1.65, -1.5]} speed={.42}>
            <PaymentCard position={[0, 0, 0]} scale={.72} opacity={.58} />
        </FloatingFinance>
        <FloatingFinance position={[-4.45, -1.8, -1.5]} speed={.5} rotate={.12}>
            <CoinStack position={[-.2, -.2, 0]} count={3} />
        </FloatingFinance>
        <FloatingFinance position={[4.55, -1.9, -1.7]} speed={.38} rotate={.05}>
            <PayrollPeople />
        </FloatingFinance>
        {[-1, 1].map(side => <mesh key={side} position={[side * 3.25, side * .15, -2.6]} rotation={[1.1, .2, side * .24]} scale={[.4, .4, .4]}>
            <torusGeometry args={[1, .025, 8, 40]} />
            <meshBasicMaterial color="#008E5E" transparent opacity={.24} />
        </mesh>)}
    </group>
}

function NetworkLink({ start, end }) {
    const from = new Vector3(...start);
    const direction = new Vector3(...end).sub(from);
    const center = from.clone().addScaledVector(direction, .5);
    const rotation = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction.clone().normalize());

    return <mesh position={center} quaternion={rotation}>
        <cylinderGeometry args={[.018, .018, direction.length(), 8]} />
        <meshBasicMaterial color="#8BEFC7" transparent opacity={.2} />
    </mesh>;
}

function FinanceNetwork() {
    const bank = [-7.2, 1.15, -1.2];
    const payments = [7.2, 1.15, -1.2];
    const payroll = [0, -2.8, -1.2];
    const network = useRef(null);

    useFrame(({ clock }) => {
        if (network.current) network.current.rotation.y = Math.sin(clock.elapsedTime * .25) * .035;
    });

    return <group ref={network}>
        <NetworkLink start={bank} end={payments} />
        <NetworkLink start={payments} end={payroll} />
        <NetworkLink start={payroll} end={bank} />
        <mesh position={[0, -.05, -1.4]} rotation={[1.15, 0, 0]} scale={[1.25, .44, 1]}>
            <torusGeometry args={[3.5, .014, 8, 80]} />
            <meshBasicMaterial color="#8BEFC7" transparent opacity={.22} />
        </mesh>
        <FloatingFinance position={bank} speed={.4} rotate={.04}>
            <BankBuilding position={[0, -.15, 0]} scale={.33} opacity={.78} />
        </FloatingFinance>
        <FloatingFinance position={payments} speed={.48}>
            <PaymentCard position={[0, 0, 0]} scale={.42} opacity={.82} />
        </FloatingFinance>
        <FloatingFinance position={payroll} speed={.36} rotate={.04}>
            <group scale={.5}><PayrollPeople /></group>
        </FloatingFinance>
        {[bank, payments, payroll].map((position, i) => <mesh key={i} position={position} scale={.12}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={.86} />
        </mesh>)}
    </group>;
}

export function FinanceScene() {
    const ref = useRef(null); const [vis, setVis] = useState(true);
    useEffect(() => {
        const el = ref.current;
        if (!el || !('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver(([entry]) => setVis(entry.isIntersecting), { threshold: 0 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    const small = typeof innerWidth === 'number' && innerWidth < 768;

    return <div ref={ref} className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Canvas frameloop={vis ? 'always' : 'never'} dpr={[1, small ? 1.2 : 1.5]} camera={{ position: [0, 0, 8], fov: 40 }} gl={{ alpha: true, antialias: !small, powerPreference: 'low-power' }}>
            <ambientLight intensity={1.1} />
            <directionalLight position={[4, 5, 5]} intensity={1.6} />
            <directionalLight position={[-5, -2, 3]} color="#5EDDA7" intensity={1} />
            <FinanceIllustration />
        </Canvas>
    </div>;
}
