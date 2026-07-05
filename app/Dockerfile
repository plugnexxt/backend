FROM public.ecr.aws/lambda/nodejs:20

# Copy dependencies
COPY package*.json ./

# Install dependencies
RUN npm install --production --ignore-scripts

# Copy files that have the logic application
COPY ./v1 ./v1
COPY environment.js ./
COPY logger.js ./
COPY main.js ./

# Switch to the non-root user before installing dependencies
USER 1000:1000

CMD [ "main.handler" ]