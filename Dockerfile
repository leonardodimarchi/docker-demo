# Use a small Node image
FROM node:20-alpine

# Create app directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install --only=production

# Bundle app source
COPY . .

# App runs on port 3000 by default
EXPOSE 3000

# Start the server
CMD ["npm", "start"]
