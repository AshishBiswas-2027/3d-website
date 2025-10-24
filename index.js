import * as THREE from 'three'
import {OrbitControls} from '/node_modules/three/examples/jsm/controls/OrbitControls.js'

const canvas = document.querySelector('canvas.webgl')

const cursor = {
    x: 0,
    y:0
}

const sizes = {
    width: window.innerWidth,
    height:window.innerHeight
}

//handling resizing 
window.addEventListener('resize', () => {
    //handiling sizes of the screen 
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    //changing the aspect ratio of the camera based on the resize 
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    //changing the renderer 
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
})


window.addEventListener('mousemove', (event) => {
    cursor.x = event.clientX / sizes.width - 0.5
    cursor.y = -(event.clientY/sizes.height - 0.5)
})

window.addEventListener('wheel', (event) => {
    
})

window.addEventListener('dblclick', () => {
    if (!document.fullscreenElement) {
        canvas.requestFullscreen()
    } else {
        document.exitFullscreen()
    }
})


//scene
const scene = new THREE.Scene()

//object
const geometry = new THREE.BoxGeometry(1, 1, 1,2,2,2)
const material = new THREE.MeshBasicMaterial({
    color: 'red',
    wireframe :true
})
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

//camera


const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height, 0.1, 10)
camera.position.z = 5
// camera.position.y = 2 
camera.lookAt(mesh.position)
scene.add(camera)

//controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true // for inertia

//renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))



//animation
const animate = () => {

    // mesh.rotation.y += 0.01
    // camera.position.x = cursor.x *3
    // camera.position.y = cursor.y * 3
    
    // camera.lookAt(mesh.position)

    controls.update() // to use damping 

    renderer.render(scene, camera)

    window.requestAnimationFrame(animate)
}
animate()

