import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 깃허브 Pages 는 주소 뒤에 저장소 이름이 붙어서, 파일 주소를 지금 위치 기준으로 적는다
  base: './',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: { groups: [{ name: 'words', test: /words\.json$/ }] },
      },
    },
  },
  // 클로드 코드 용어장(5173)과 함께 켤 수 있게 다른 문 번호를 쓴다.
  // 며칠째인지는 주소마다 따로 기억되므로 번호를 고정한다
  server: { port: 5174, strictPort: true },
})
