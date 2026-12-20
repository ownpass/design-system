FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
# "prepare" builds the package, which needs the sources, so skip it here: the sources are mounted at run time.
RUN npm ci --ignore-scripts
COPY . .
EXPOSE 6006
CMD ["npx", "storybook", "dev", "-p", "6006", "--host", "0.0.0.0", "--no-open"]
