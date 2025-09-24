FROM node:22.18.0

LABEL maintainer="liubofang<421419567@qq.com>"

RUN mkdir -p /var/publish/nest
 
ADD ./ /var/publish/nest
 
WORKDIR /var/publish/nest
 
RUN npm config set registry https://registry.npmmirror.com

RUN npm install
 
EXPOSE 3000
 
CMD ["node","./dist/main.js"]
