import { Component, lazy, Suspense, useEffect, useState } from 'react';
import { calm } from '../../animations/gsap';
const Scene3D = lazy(() => import('../Scene3D'));

class EB extends Component { state = { e: false }; static getDerivedStateFromError() { return { e: true } } render() { return this.state.e ? null : this.props.children } }
export function Deco3D(props) { const [ok, setOk] = useState(false); useEffect(() => { setOk(!calm() && !!window.WebGLRenderingContext) }, []); return ok ? <EB><Suspense fallback={null}><Scene3D {...props} /></Suspense></EB> : null }
