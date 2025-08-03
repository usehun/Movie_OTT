
const panelSize = 300


// 패널별 각도
function panelDegree(panelIndex: number, panelCnt: number) {
   return panelIndex * (360 / panelCnt)
}

// 패널이 각도별로 전진하는 거리
function panelDist(panelSize: number, panelCnt: number) {
  return  (panelSize / 2) / Math.tan((2 * Math.PI) / panelCnt / 2)
}

// 패널이 회전하는 각도
function panelRotate() {
    
}

const calcPanel = {
    panelSize,
    panelDist,
    panelDegree,
    panelRotate
}

export default calcPanel

