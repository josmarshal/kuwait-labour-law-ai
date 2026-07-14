# Deploy to Google Cloud Compute Engine (VM)
# Ensure you are logged into gcloud before running this: `gcloud auth login` and `gcloud config set project [YOUR_PROJECT_ID]`

$PROJECT_ID = "YOUR_PROJECT_ID" # REPLACE THIS
$ZONE = "us-central1-a"
$INSTANCE_NAME = "kuwait-labour-portal"

Write-Host "1. Creating Virtual Machine ($INSTANCE_NAME)..."
# Create an e2-standard-2 instance (2 vCPUs, 8GB RAM) with Ubuntu 22.04
# gcloud compute instances create $INSTANCE_NAME --project=$PROJECT_ID --zone=$ZONE --machine-type=e2-standard-2 --image-family=ubuntu-2204-lts --image-project=ubuntu-os-cloud --tags=http-server,https-server,portal-server

Write-Host "2. Configuring Firewall rules..."
# Allow traffic on port 80, 443, and 3005
# gcloud compute firewall-rules create allow-http --direction=INGRESS --priority=1000 --network=default --action=ALLOW --rules=tcp:80 --source-ranges=0.0.0.0/0 --target-tags=http-server
# gcloud compute firewall-rules create allow-https --direction=INGRESS --priority=1000 --network=default --action=ALLOW --rules=tcp:443 --source-ranges=0.0.0.0/0 --target-tags=https-server
# gcloud compute firewall-rules create allow-portal --direction=INGRESS --priority=1000 --network=default --action=ALLOW --rules=tcp:3005,tcp:8000 --source-ranges=0.0.0.0/0 --target-tags=portal-server

Write-Host "3. Waiting for VM to boot up..."
Start-Sleep -Seconds 30

Write-Host "4. Installing Docker and Docker Compose on the VM..."
$DOCKER_INSTALL_CMD = "sudo apt-get update && sudo apt-get install -y docker.io docker-compose && sudo systemctl start docker && sudo systemctl enable docker && sudo usermod -aG docker `$USER"
# gcloud compute ssh $INSTANCE_NAME --zone=$ZONE --command=$DOCKER_INSTALL_CMD

Write-Host "5. Uploading project files..."
# Create a directory for the app
# gcloud compute ssh $INSTANCE_NAME --zone=$ZONE --command="mkdir -p ~/kuwait-labour-law"
# Copy necessary files (Exclude large node_modules and .venv via gcloud ignore if possible, or just copy specific folders)
# gcloud compute scp --recurse backend frontend docker-compose.yml requirements.txt .env.example $INSTANCE_NAME`:~/kuwait-labour-law/ --zone=$ZONE

Write-Host "6. Starting the application..."
# gcloud compute ssh $INSTANCE_NAME --zone=$ZONE --command="cd ~/kuwait-labour-law && cp .env.example .env && sudo docker-compose up --build -d"

Write-Host "Deployment script finished! To find your public IP, run:"
Write-Host "gcloud compute instances describe $INSTANCE_NAME --zone=$ZONE --format='get(networkInterfaces[0].accessConfigs[0].natIP)'"
