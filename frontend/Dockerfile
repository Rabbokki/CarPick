FROM node:20-bullseye-slim

WORKDIR /app

COPY frontend/package.json frontend/package-lock.json* ./
# lock 파일이 있으면 ci, 없으면 install
RUN if [ -f package-lock.json ]; then npm ci; else npm install --silent; fi

COPY frontend .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]


