# Deploy script for Google Cloud Run
# Ensure you have logged in using `gcloud auth login` and set your project via `gcloud config set project [PROJECT_ID]`

$PROJECT_ID = "YOUR_PROJECT_ID" # Replace with your Google Cloud Project ID
$REGION = "us-central1"

# 1. Build and submit backend image
Write-Host "Building and deploying backend..."
# Uncomment when ready
# gcloud builds submit --tag gcr.io/$PROJECT_ID/kuwait-labour-backend backend/
# gcloud run deploy kuwait-labour-backend --image gcr.io/$PROJECT_ID/kuwait-labour-backend --platform managed --region $REGION --allow-unauthenticated

# 2. Build and submit frontend image
Write-Host "Building and deploying frontend..."
# Uncomment when ready
# gcloud builds submit --tag gcr.io/$PROJECT_ID/kuwait-labour-frontend frontend/
# gcloud run deploy kuwait-labour-frontend --image gcr.io/$PROJECT_ID/kuwait-labour-frontend --platform managed --region $REGION --allow-unauthenticated
