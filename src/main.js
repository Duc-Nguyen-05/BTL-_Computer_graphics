import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

const axesHelper = new THREE.AxesHelper(10);
scene.add(axesHelper);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 4, -8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
// controls.enabled = false; // Tắt OrbitControls để dùng camera tự động

// Ánh sáng
const ambient = new THREE.AmbientLight(0xffffff, 0.3);
const dir = new THREE.DirectionalLight(0xffffff, 1);
dir.position.set(15, 15, 15);
dir.castShadow = true;
dir.shadow.mapSize.width = 2048;
dir.shadow.mapSize.height = 2048;
dir.shadow.camera.near = 0.5;
dir.shadow.camera.far = 60;
dir.shadow.camera.left = -50;
dir.shadow.camera.right = 50;
dir.shadow.camera.top = 40;
dir.shadow.camera.bottom = -40;
scene.add(ambient, dir);

// Mặt trời hiển thị
const sunGeo = new THREE.SphereGeometry(1, 32, 32);
const sunMat = new THREE.MeshBasicMaterial({ color: 0xffee88 });
const sunMesh = new THREE.Mesh(sunGeo, sunMat);
sunMesh.position.copy(dir.position);
scene.add(sunMesh);

// Vật liệu
const redMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 });
const jeansMaterial = new THREE.MeshStandardMaterial({ color: 0x4169e1 });
const skinMaterial = new THREE.MeshStandardMaterial({ color: 0xffdbac });
// Tạo loader
const textureLoader = new THREE.TextureLoader();

// Tải ảnh texture
const textureGround = textureLoader.load('../asset/Grass001_2K-PNG_Color.png');
const textureBridge = textureLoader.load('../asset/bark_willow_diff_4k.jpg');
const textureWater = textureLoader.load('../asset/water.jpg');
const textureFace = textureLoader.load('../asset/face.webp');
// Group body
const allBodyGroup = new THREE.Group();
scene.add(allBodyGroup);
// Thân
const bodyGeo = new THREE.BoxGeometry(1, 1.5, 0.5);
const body = new THREE.Mesh(bodyGeo, redMaterial);
body.position.y = 3;
body.castShadow = true;
allBodyGroup.add(body);

// Đầu
// const headGeo = new THREE.BoxGeometry(0.6, 0.6, 0.6);
const headGeo = new THREE.SphereGeometry(0.6, 16, 16);
const headMaterial = new THREE.MeshStandardMaterial({ map: textureFace });
const head = new THREE.Mesh(headGeo, headMaterial);
// head.position.y = 1.5;
head.position.y = 3 + 0.75 + 0.6;
head.scale.y = 1.3;
head.rotation.y = -Math.PI / 2;
head.castShadow = true;
allBodyGroup.add(head);

// ==================== TAY Test ====================
// const testArmGroup = new THREE.Group();

// testArmGroup.rotation.z = Math.PI / 2;
// // testArmGroup.position.set(0, 0.75 + 0.6 * 1.3, 0);
// head.add(testArmGroup);

// // Khớp vai trái
// const testShoulderJoint = new THREE.Mesh(
//     new THREE.SphereGeometry(0.18, 16, 16),
//     redMaterial
// );
// testShoulderJoint.castShadow = true;
// testArmGroup.add(testShoulderJoint);

// // Bắp tay trái (Cylinder)
// const testUpperArmGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.7, 16);
// const testUpperArm = new THREE.Mesh(testUpperArmGeo, redMaterial);
// testUpperArm.position.y = -0.35;
// testUpperArm.castShadow = true;
// testArmGroup.add(testUpperArm);

// // Group cho cánh tay trái
// const testForearmGroup = new THREE.Group();
// testForearmGroup.position.y = -0.35;
// testUpperArm.add(testForearmGroup);

// // Khớp khuỷu trái
// const testElbowJoint = new THREE.Mesh(
//     new THREE.SphereGeometry(0.15, 16, 16),
//     redMaterial
// );
// testElbowJoint.castShadow = true;
// testForearmGroup.add(testElbowJoint);

// // Cánh tay trái (Cylinder)
// const testForearmGeo = new THREE.CylinderGeometry(0.15, 0.13, 0.8, 16);
// const testForearm = new THREE.Mesh(testForearmGeo, redMaterial);
// testForearm.position.y = -0.4;
// testForearm.castShadow = true;
// testForearmGroup.add(testForearm);

// // Group cho bàn tay trái
// const testHandGroup = new THREE.Group();
// testHandGroup.position.y = -0.8;
// testForearmGroup.add(testHandGroup);

// // Khớp cổ tay trái
// const testWristJoint = new THREE.Mesh(
//     new THREE.SphereGeometry(0.13, 16, 16),
//     skinMaterial
// );
// testWristJoint.castShadow = true;
// testHandGroup.add(testWristJoint);

// // Bàn tay trái
// const testHandGeo = new THREE.BoxGeometry(0.22, 0.35, 0.22);
// const testHand = new THREE.Mesh(testHandGeo, skinMaterial);
// testHand.position.y = -0.175;
// testHand.castShadow = true;
// testHandGroup.add(testHand);
// ==================== TAY TRÁI ====================
const leftArmGroup = new THREE.Group();
leftArmGroup.position.set(-0.65, 0.5, 0);
// leftArmGroup.position.set(0, 0.75 + 0.6 * 1.3, 0);
body.add(leftArmGroup);

// Khớp vai trái
const leftShoulderJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 16),
    redMaterial
);
leftShoulderJoint.castShadow = true;
leftArmGroup.add(leftShoulderJoint);

// Bắp tay trái (Cylinder)
const leftUpperArmGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.7, 16);
const leftUpperArm = new THREE.Mesh(leftUpperArmGeo, redMaterial);
leftUpperArm.position.y = -0.35;
leftUpperArm.castShadow = true;
leftArmGroup.add(leftUpperArm);

// Group cho cánh tay trái
const leftForearmGroup = new THREE.Group();
leftForearmGroup.position.y = -0.35;
leftUpperArm.add(leftForearmGroup);

// Khớp khuỷu trái
const leftElbowJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 16),
    redMaterial
);
leftElbowJoint.castShadow = true;
leftForearmGroup.add(leftElbowJoint);

// Cánh tay trái (Cylinder)
const leftForearmGeo = new THREE.CylinderGeometry(0.15, 0.13, 0.8, 16);
const leftForearm = new THREE.Mesh(leftForearmGeo, redMaterial);
leftForearm.position.y = -0.4;
leftForearm.castShadow = true;
leftForearmGroup.add(leftForearm);

// Group cho bàn tay trái
const leftHandGroup = new THREE.Group();
leftHandGroup.position.y = -0.8;
leftForearmGroup.add(leftHandGroup);

// Khớp cổ tay trái
const leftWristJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 16, 16),
    skinMaterial
);
leftWristJoint.castShadow = true;
leftHandGroup.add(leftWristJoint);

// Bàn tay trái
const leftHandGeo = new THREE.BoxGeometry(0.22, 0.35, 0.22);
const leftHand = new THREE.Mesh(leftHandGeo, skinMaterial);
leftHand.position.y = -0.175;
leftHand.castShadow = true;
leftHandGroup.add(leftHand);
//test
// const testGroupAirm = leftArmGroup.clone();
// testGroupAirm.position.x = -2;
// head.add(testGroupAirm);

// ==================== TAY PHẢI ====================
const rightArmGroup = new THREE.Group();
rightArmGroup.position.set(0.65, 0.5, 0);
body.add(rightArmGroup);

// Khớp vai phải
const rightShoulderJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 16),
    redMaterial
);
rightShoulderJoint.castShadow = true;
rightArmGroup.add(rightShoulderJoint);

// Bắp tay phải (Cylinder)
const rightUpperArmGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.7, 16);
const rightUpperArm = new THREE.Mesh(rightUpperArmGeo, redMaterial);
rightUpperArm.position.y = -0.35;
rightUpperArm.castShadow = true;
rightArmGroup.add(rightUpperArm);

// Group cho cánh tay phải
const rightForearmGroup = new THREE.Group();
rightForearmGroup.position.y = -0.35;
rightUpperArm.add(rightForearmGroup);

// Khớp khuỷu phải
const rightElbowJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 16),
    redMaterial
);
rightElbowJoint.castShadow = true;
rightForearmGroup.add(rightElbowJoint);

// Cánh tay phải (Cylinder)
const rightForearmGeo = new THREE.CylinderGeometry(0.15, 0.13, 0.8, 16);
const rightForearm = new THREE.Mesh(rightForearmGeo, redMaterial);
rightForearm.position.y = -0.4;
rightForearm.castShadow = true;
rightForearmGroup.add(rightForearm);

// Group cho bàn tay phải
const rightHandGroup = new THREE.Group();
rightHandGroup.position.y = -0.8;
rightForearmGroup.add(rightHandGroup);

// Khớp cổ tay phải
const rightWristJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 16, 16),
    skinMaterial
);
rightWristJoint.castShadow = true;
rightHandGroup.add(rightWristJoint);

// Bàn tay phải
const rightHandGeo = new THREE.BoxGeometry(0.22, 0.35, 0.22);
const rightHand = new THREE.Mesh(rightHandGeo, skinMaterial);
rightHand.position.y = -0.175;
rightHand.castShadow = true;
rightHandGroup.add(rightHand);

// ==================== CHÂN TRÁI ====================
const leftLegGroup = new THREE.Group();
leftLegGroup.position.set(-0.3, -0.75, 0);
body.add(leftLegGroup);

// Khớp háng trái
const leftHipJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 16, 16),
    jeansMaterial
);
leftHipJoint.castShadow = true;
leftLegGroup.add(leftHipJoint);

// Bắp chân trái (Cylinder)
const leftThighGeo = new THREE.CylinderGeometry(0.18, 0.16, 1.0, 16);
const leftThigh = new THREE.Mesh(leftThighGeo, jeansMaterial);
leftThigh.position.y = -0.5;
leftThigh.castShadow = true;
leftLegGroup.add(leftThigh);

// Group cho cẳng chân trái
const leftCalfGroup = new THREE.Group();
leftCalfGroup.position.y = -0.5;
leftThigh.add(leftCalfGroup);

// Khớp gối trái
const leftKneeJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 16, 16),
    jeansMaterial
);
leftKneeJoint.castShadow = true;
leftCalfGroup.add(leftKneeJoint);

// Cẳng chân trái (Cylinder)
const leftCalfGeo = new THREE.CylinderGeometry(0.16, 0.14, 1, 16);
const leftCalf = new THREE.Mesh(leftCalfGeo, jeansMaterial);
leftCalf.position.y = -0.45;
leftCalf.castShadow = true;
leftCalfGroup.add(leftCalf);

// Group cho bàn chân trái
const leftFootGroup = new THREE.Group();
leftFootGroup.position.y = -1;
leftCalfGroup.add(leftFootGroup);

// Khớp cổ chân trái
const leftAnkleJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 16),
    jeansMaterial
);
leftAnkleJoint.castShadow = true;
leftFootGroup.add(leftAnkleJoint);

// Bàn chân trái
const leftFootGeo = new THREE.BoxGeometry(0.32, 0.25, 0.5);
const leftFoot = new THREE.Mesh(leftFootGeo, jeansMaterial);
leftFoot.position.y = -0.125;
leftFoot.position.z = 0.1;
leftFoot.castShadow = true;
leftFootGroup.add(leftFoot);

// ==================== CHÂN PHẢI ====================
const rightLegGroup = new THREE.Group();
rightLegGroup.position.set(0.3, -0.75, 0);
body.add(rightLegGroup);

// Khớp háng phải
const rightHipJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 16, 16),
    jeansMaterial
);
rightHipJoint.castShadow = true;
rightLegGroup.add(rightHipJoint);

// Bắp chân phải
const rightThighGeo = new THREE.CylinderGeometry(0.18, 0.16, 1.0, 16);
const rightThigh = new THREE.Mesh(rightThighGeo, jeansMaterial);
rightThigh.position.y = -0.5;
rightThigh.castShadow = true;
rightLegGroup.add(rightThigh);

// Group cho cẳng chân phải
const rightCalfGroup = new THREE.Group();
rightCalfGroup.position.y = -0.5;
rightThigh.add(rightCalfGroup);

// Khớp gối phải
const rightKneeJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 16, 16),
    jeansMaterial
);
rightKneeJoint.castShadow = true;
rightCalfGroup.add(rightKneeJoint);

// Cẳng chân phải (Cylinder)
const rightCalfGeo = new THREE.CylinderGeometry(0.16, 0.14, 1, 16);
const rightCalf = new THREE.Mesh(rightCalfGeo, jeansMaterial);
rightCalf.position.y = -0.5;
rightCalf.castShadow = true;
rightCalfGroup.add(rightCalf);

// Group cho bàn chân phải
const rightFootGroup = new THREE.Group();
rightFootGroup.position.y = -1;
rightCalfGroup.add(rightFootGroup);

// Khớp cổ chân phải
const rightAnkleJoint = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 16),
    jeansMaterial
);
rightAnkleJoint.castShadow = true;
rightFootGroup.add(rightAnkleJoint);

// Bàn chân phải
const rightFootGeo = new THREE.BoxGeometry(0.32, 0.25, 0.5);
const rightFoot = new THREE.Mesh(rightFootGeo, jeansMaterial);
rightFoot.position.y = -0.125;
rightFoot.position.z = 0.1;
rightFoot.castShadow = true;
rightFootGroup.add(rightFoot);
// ==================== Bờ ====================
// Bờ bên trái
const leftBankGeo = new THREE.BoxGeometry(50, 0.5, 20);
const grassMaterial = new THREE.MeshStandardMaterial({ map: textureGround });
const leftBank = new THREE.Mesh(leftBankGeo, grassMaterial);
leftBank.position.set(0, -0.25, -15);
leftBank.receiveShadow = true;
scene.add(leftBank);

// Bờ bên phải
const rightBankGeo = new THREE.BoxGeometry(50, 0.5, 20);
const rightBank = new THREE.Mesh(rightBankGeo, grassMaterial);
rightBank.position.set(0, -0.25, 15);
rightBank.receiveShadow = true;
scene.add(rightBank);

// phản chiếu
const riverGeo = new THREE.PlaneGeometry(50, 10);

// Tạo Reflector (mặt phản chiếu thực)
const reflector = new Reflector(riverGeo, {
    textureWidth: Math.floor(window.innerWidth * window.devicePixelRatio),
    textureHeight: Math.floor(window.innerHeight * window.devicePixelRatio),
    color: 0x8899ff,    // màu tint phản chiếu (tweak để giống nước)
    clipBias: 0.003,    // nhỏ giúp tránh artifact
    recursion: 0
});
reflector.rotation.x = -Math.PI / 2;
// reflector.position.y = 0.001;
reflector.position.z = 0.001;
reflector.receiveShadow = true;
scene.add(reflector);

const waterMat = new THREE.MeshStandardMaterial({
    // color: 0x1e90ff,
    map: textureWater,
    metalness: 0.2,
    roughness: 0.4,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide
});
const waterOverlay = new THREE.Mesh(new THREE.PlaneGeometry(50, 10), waterMat);
// waterOverlay.rotation.x = -Math.PI / 2;
waterOverlay.position.z = 0.002;
waterOverlay.receiveShadow = false;
reflector.add(waterOverlay);

// ==================== CẦU ====================
// Mặt cầu
const bridgeGeo = new THREE.BoxGeometry(3, 0.3, 12);
const bridgeMaterial = new THREE.MeshStandardMaterial({ map: textureBridge });
const bridge = new THREE.Mesh(bridgeGeo, bridgeMaterial);
bridge.position.set(0, 0.15, 0);
bridge.castShadow = true;
bridge.receiveShadow = true;
scene.add(bridge);

// Lan can trái
for (let i = 0; i < 12; i++) {
    const post = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.8, 0.1),
        bridgeMaterial
    );
    post.position.set(-1.4, 0.55, -5.5 + i);
    post.castShadow = true;
    bridge.add(post);
}

// Thanh ngang lan can trái
const leftRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.1, 12),
    bridgeMaterial
);
leftRail.position.set(-1.4, 0.9, 0);
leftRail.castShadow = true;
bridge.add(leftRail);

// Lan can phải
for (let i = 0; i < 12; i++) {
    const post = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.8, 0.1),
        bridgeMaterial
    );
    post.position.set(1.4, 0.55, -5.5 + i);
    post.castShadow = true;
    bridge.add(post);
}

// Thanh ngang lan can phải
const rightRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.1, 12),
    bridgeMaterial
);
rightRail.position.set(1.4, 0.9, 0);
rightRail.castShadow = true;
bridge.add(rightRail);
// // ==================== Cây ====================
function creatTree(x, z, heightBody, heightLeaf) {
    // Group cây
    const treeGroup = new THREE.Group();
    treeGroup.position.set(x, 0, z);
    scene.add(treeGroup);
    // Thân cây
    const bodyTreeGeo = new THREE.CylinderGeometry(0.5, 0.75, heightBody);
    const bodyTreeMaterial = new THREE.MeshStandardMaterial({ map: textureBridge })
    const bodyTree = new THREE.Mesh(bodyTreeGeo, bodyTreeMaterial);
    bodyTree.position.set(0, heightBody / 2, 0);
    bodyTree.castShadow = true;
    bodyTree.receiveShadow = true;
    treeGroup.add(bodyTree);
    // Tán cây
    const leafTreeGeo = new THREE.CylinderGeometry(0, 3, heightLeaf);
    const leafTreeMaterial = new THREE.MeshStandardMaterial({ map: textureGround })
    const leafTree = new THREE.Mesh(leafTreeGeo, leafTreeMaterial);
    leafTree.position.y = heightBody / 2 + heightLeaf / 2;
    leafTree.castShadow = true;
    leafTree.receiveShadow = true;
    bodyTree.add(leafTree);
    return bodyTree;
}
creatTree(10, 18, 7, 5);
creatTree(-5, 8, 7, 5);
creatTree(15, -15, 7, 5);
creatTree(5, -8, 7, 5);

// // Group cây
// const treeGroup = new THREE.Group();
// treeGroup.position.set(10, 0, 18);
// treeGroup.rotation.z = -Math.PI / 6;
// scene.add(treeGroup);
// // Thân cây
// const bodyTreeGeo = new THREE.CylinderGeometry(0.5, 0.75, 7);
// const bodyTreeMaterial = new THREE.MeshStandardMaterial({ map: textureBridge })
// const bodyTree = new THREE.Mesh(bodyTreeGeo, bodyTreeMaterial);
// bodyTree.position.set(0, 3.5, 0);
// bodyTree.castShadow = true;
// bodyTree.receiveShadow = true;
// treeGroup.add(bodyTree);


// Tán cây
// const leafTreeGeo = new THREE.CylinderGeometry(0, 3, 5);
// const leafTreeMaterial = new THREE.MeshStandardMaterial({ map: textureGround })
// const leafTree = new THREE.Mesh(leafTreeGeo, leafTreeMaterial);
// leafTree.position.y = 7 / 2 + 5 / 2;
// leafTree.castShadow = true;
// leafTree.receiveShadow = true;
// bodyTree.add(leafTree);
// Biến animation
let time = 0;
let isJumping = false;
let jumpVelocity = 0;
const gravity = -0.02;
const jumpPower = 0.3;
const moveSpeed = 0.08;
const rotationSpeed = 0.05;

// Biến điều khiển WASD
const keys = {
    w: false,
    a: false,
    s: false,
    d: false
};

// Xử lý phím bấm
document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (key === 'w') keys.w = true;
    if (key === 'a') keys.a = true;
    if (key === 's') keys.s = true;
    if (key === 'd') keys.d = true;

    if (e.code === 'Space' && !isJumping) {
        isJumping = true;
        jumpVelocity = jumpPower;
    }
});

document.addEventListener('keyup', (e) => {
    const key = e.key.toLowerCase();
    if (key === 'w') keys.w = false;
    if (key === 'a') keys.a = false;
    if (key === 's') keys.s = false;
    if (key === 'd') keys.d = false;
});

// Hàm cập nhật camera theo robot (góc nhìn thứ 3)
function updateCamera() {
    const offset = new THREE.Vector3(0, 4, -8);

    // Xoay offset theo hướng của robot
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), allBodyGroup.rotation.y);

    // Đặt camera ở phía sau robot
    const targetCameraPos = new THREE.Vector3(
        allBodyGroup.position.x + body.position.x + offset.x,
        allBodyGroup.position.y + body.position.y + 1 + offset.y,
        allBodyGroup.position.z + body.position.z + offset.z
    );

    // Làm mượt chuyển động camera
    camera.position.lerp(targetCameraPos, 0.1);

    // Camera nhìn vào robot
    const lookAtPos = new THREE.Vector3(
        allBodyGroup.position.x + body.position.x,
        allBodyGroup.position.y + body.position.y + 1,
        allBodyGroup.position.z + body.position.z
    );
    camera.lookAt(lookAtPos);
}

// Render loop
function animate() {
    requestAnimationFrame(animate);

    // Kiểm tra xem robot có đang di chuyển không
    const isMoving = keys.w || keys.a || keys.s || keys.d;

    if (isMoving) {
        time += 0.08;

        // Di chuyển và xoay robot
        if (keys.w) {
            allBodyGroup.position.x += Math.sin(allBodyGroup.rotation.y) * moveSpeed;
            allBodyGroup.position.z += Math.cos(allBodyGroup.rotation.y) * moveSpeed;
        }
        if (keys.s) {
            allBodyGroup.position.x -= Math.sin(allBodyGroup.rotation.y) * moveSpeed;
            allBodyGroup.position.z -= Math.cos(allBodyGroup.rotation.y) * moveSpeed;
        }
        if (keys.a) {
            allBodyGroup.rotation.y += rotationSpeed;
        }
        if (keys.d) {
            allBodyGroup.rotation.y -= rotationSpeed;
        }
        // Animation đi bộ - chân
        const legSwing = Math.sin(time) * 0.6;
        leftLegGroup.rotation.x = legSwing;
        rightLegGroup.rotation.x = -legSwing;

        // Uốn cong đầu gối
        leftCalfGroup.rotation.x = Math.max(0, -legSwing * 0.8);
        rightCalfGroup.rotation.x = Math.max(0, legSwing * 0.8);

        // Animation vung tay
        const armSwing = Math.sin(time) * 0.7;
        leftArmGroup.rotation.x = -armSwing;
        rightArmGroup.rotation.x = armSwing;
        // Uốn cong cánh tay
        leftForearmGroup.rotation.x = -Math.abs(armSwing * 0.8);
        rightForearmGroup.rotation.x = -Math.abs(armSwing * 0.8);
    } else {
        // Reset về tư thế đứng yên
        leftLegGroup.rotation.x *= 0.9;
        rightLegGroup.rotation.x *= 0.9;
        leftCalfGroup.rotation.x *= 0.9;
        rightCalfGroup.rotation.x *= 0.9;
        leftArmGroup.rotation.x *= 0.9;
        rightArmGroup.rotation.x *= 0.9;
        leftForearmGroup.rotation.x *= 0.9;
        rightForearmGroup.rotation.x *= 0.9;
    }

    // Animation nhảy
    if (isJumping) {
        jumpVelocity += gravity;
        allBodyGroup.position.y += jumpVelocity;

        // Kiểm tra chạm đất
        if (allBodyGroup.position.y <= 0) {
            allBodyGroup.position.y = 0;
            isJumping = false;
            jumpVelocity = 0;

        }
    }
    // Robot thở nhẹ
    body.scale.y = 1 + Math.sin(time) * 0.1;
    body.scale.x = body.scale.z = 1 - Math.sin(time) * 0.05;

    // Xoay đầu
    // head.rotation.y = -Math.PI / 2 + Math.sin(time) * 1;

    // Cập nhật camera theo robot
    updateCamera();

    renderer.render(scene, camera);
}
animate();