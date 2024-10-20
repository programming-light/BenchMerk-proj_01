FROM node:20

# Set the working directory for the client
WORKDIR /app/client

# Copy package.json and package-lock.json first for better caching
COPY client/package*.json ./

# Install client dependencies
RUN npm install

# Copy the rest of the client application
COPY client .

# Expose the necessary port for the client
EXPOSE 5173

# Start the client application
CMD ["npm", "run", "dev"]
