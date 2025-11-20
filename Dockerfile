# Start with a Node.js image
FROM node:20-alpine

# Set the working directory
WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./

# Install dependencies (including Prisma)
RUN npm install

# Copy all source code (including your 'prisma' folder)
COPY . .

# 🔑 CRITICAL FIX: Generate the Prisma Client
# This creates the necessary files that PrismaClient() looks for.
RUN npx prisma generate

# Compile your TypeScript code into the 'build' folder
# (Assuming your package.json has a "build" script)
RUN npm run build

# Command to run the compiled application
CMD ["node", "build/index.js"]