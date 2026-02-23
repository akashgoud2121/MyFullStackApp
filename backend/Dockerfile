# Use a lightweight Node.js image
FROM node:18-slim

# Set the working directory inside the container
WORKDIR /app

# Copy package files first to leverage Docker's cache
COPY package*.json ./

# Install only production dependencies
RUN npm install --production

# Copy the rest of your backend code
COPY . .

# Expose the port your app runs on
EXPOSE 8080

# Start the application
CMD ["node", "index.js"]