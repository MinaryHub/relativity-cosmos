# Universe Born from Light — Einstein Physics Interactive Exhibit
*(빛에서 시작된 우주 — 아인슈타인 물리학 인터랙티브 전시)*

An equation-free, 8-act interactive static web exhibit exploring Albert Einstein's landmark physics theories and their real-world applications with live HTML5 Canvas simulations, Web Audio effects, and instant **English (default) / Korean (한국어)** language switching.

## 8 Acts
1. **Act 1 · Time (`1. Time` / `1. 시간`)**: Light-clock time dilation + Web Audio clock-beat comparison.
2. **Act 2 · Now (`2. Now` / `2. 동시`)**: Space train & expanding light waves demonstrating the relativity of simultaneity.
3. **Act 3 · E=mc² (`3. E=mc²`)**: Compare coal burning, solar nuclear fusion (0.7% mass conversion), and matter–antimatter annihilation (100%).
4. **Act 4 · Gravity (`4. Gravity` / `4. 중력`)**: Interactive 3D spacetime curvature mesh, orbit launching, and binary black hole merger gravitational waves.
5. **Act 5 · Photons (`5. Photons` / `5. 광전효과`)**: Nobel-winning Photoelectric Effect — adjust light frequency (spectrum) and intensity to watch photon wave-packets eject electrons and light the bulb.
6. **Act 6 · Atoms (`6. Atoms` / `6. 브라운운동`)**: Brownian motion microscope view with temperature control and Water Molecules X-Ray mode.
7. **Act 7 · Proof (`7. Proof` / `7. 증명`)**: Interactive GPS 11.4 km relativistic drift experiment + 8-milestone modern civilization proof timeline.
8. **Act 8 · Daily Life (`8. Daily Life` / `8. 생활적용`)**: Interactive city & technology map with live mini-physics visualizers showing how Relativity, Photoelectric Effect, Lasers (1917), `E=mc²`, and Brownian Motion power GPS, solar panels, phone cameras, fiber internet, PET scans, yellow gold, car batteries, HEPA air filters, and finance.

## Screenshots
All screenshots are stored in [`screenshots/`](./screenshots/):
- `01-time-dilation.png` · `02-simultaneity.png` · `03-mass-energy.png` · `04-gravity-spacetime.png`
- `05-photoelectric-effect.png` · `06-brownian-motion.png` · `07-gps-proof.png` · `08-korean-mode.png`
- `09-daily-life.png` · `10-daily-life-ko.png`

![Everyday Life Applications](./screenshots/09-daily-life.png)
![Photoelectric Effect](./screenshots/05-photoelectric-effect.png)

## 로컬 실행
외부 빌드 도구 없이 정적 파일로 바로 실행됩니다.

```bash
python3 -m http.server 3000
```

브라우저에서 `http://localhost:3000`을 엽니다.

## Vercel 배포
### 방법 1: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

### 방법 2: GitHub 연동 (권장)
1. 이 디렉터리를 GitHub 저장소에 푸시합니다.
2. [Vercel 대시보드](https://vercel.com/new)에서 해당 저장소를 Import 합니다.
3. Framework Preset은 `Other`, Build Command는 비워두고 Output Directory는 `.` (기본값)으로 Deploy를 클릭합니다.
