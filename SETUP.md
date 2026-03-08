# KALPA AI - AWS Setup Instructions

This guide will help you set up Amazon Bedrock (Claude AI) for your KALPA farming app.

## Prerequisites

1. **AWS Account** - Create one at [aws.amazon.com](https://aws.amazon.com)
2. **Node.js** - Install from [nodejs.org](https://nodejs.org)
3. **AWS CLI** - Install and configure

## Step 1: Install AWS CLI

```bash
# Windows (using winget)
winget install Amazon.AWSCLI

# Or download from: https://aws.amazon.com/cli/
```

Configure AWS:

```bash
aws configure
# Enter your:
# - AWS Access Key ID
# - AWS Secret Access Key
# - Region (e.g., us-east-1)
# - Output format: json
```

## Step 2: Enable Amazon Bedrock

1. Go to [Amazon Bedrock Console](https://console.aws.amazon.com/bedrock/)
2. Click "Model access" in the left sidebar
3. Click "Enable" for **Claude 3 Sonnet**
4. Wait for access to be granted (usually instant)

## Step 3: Deploy the Backend

Navigate to the backend folder and deploy:

```bash
cd backend

# Install Serverless Framework
npm install -g serverless

# Install dependencies
npm install

# Deploy to AWS
serverless deploy
```

This will create:

- AWS Lambda function
- API Gateway endpoint
- DynamoDB table (optional)

**Save the API endpoint URL shown after deployment!**

## Step 4: Update Frontend Configuration

Open `frontend/src/services/awsBedrockService.js` and replace:

```javascript
API_ENDPOINT: 'https://YOUR_API_ID.execute-api.us-east-1.amazonaws.com/dev/ask';
```

With your actual API endpoint:

```javascript
API_ENDPOINT: 'https://abc123.execute-api.us-east-1.amazonaws.com/dev/ask';
```

## Step 5: Test the Integration

1. Start the frontend:

```bash
cd frontend
npm start
```

2. Open the app and try asking questions like:
   - "शेंगा चे भाव काय आहेत?" (What's the price of groundnut?)
   - "मका कसा लावाव?" (How to grow maize?)
   - "पावसाळ्यात कोणती फसल लावावची?" (Which crops to grow in rainy season?)

The AI will now understand and answer ALL queries intelligently!

## Cost Estimation

Amazon Bedrock pricing (Claude 3 Sonnet):

- Input: $0.003 per 1K tokens
- Output: $0.015 per 1K tokens

For a typical farming app with 1000 users asking 10 questions/day:

- ~30,000 input tokens/day ≈ $0.09
- ~60,000 output tokens/day ≈ $0.90
- **Total: ~$30/month**

## Troubleshooting

### "Access Denied" error

- Make sure Bedrock access is enabled for Claude in AWS Console
- Check IAM permissions

### "Timeout" error

- Increase timeout in `serverless.yml` (currently 30 seconds)
- Check CloudWatch logs in AWS Console

### CORS errors

- The Lambda function already includes CORS headers
- Make sure to use the correct API endpoint URL

## Alternative: Use AWS SDK Directly in Browser

If you don't want to deploy a backend, you can use AWS Cognito for authentication and call Bedrock directly from the frontend. Contact us for this advanced setup.

---

**Need Help?**
Create an issue at: https://github.com/your-repo/kalpa/issues
