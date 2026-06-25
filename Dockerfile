FROM node:18-bullseye-slim

# تثبيت FFmpeg والخطوط (عربي/إنجليزي) وأدوات التحميل
RUN apt-get update && apt-get install -y ffmpeg fonts-noto curl unzip fontconfig

# تحميل وتثبيت خط Caveat للعلامة المائية
RUN mkdir -p /usr/share/fonts/truetype/caveat && \
    curl -L -o caveat.zip "https://fonts.google.com/download?family=Caveat" && \
    unzip caveat.zip -d /usr/share/fonts/truetype/caveat && \
    rm caveat.zip && \
    fc-cache -fv

WORKDIR /app
COPY package.json .
RUN npm install
COPY . .

CMD ["npm", "start"]