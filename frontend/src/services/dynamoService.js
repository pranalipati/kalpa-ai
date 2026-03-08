import {
  DynamoDBClient,
  PutItemCommand,
  GetItemCommand,
  QueryCommand,
} from '@aws-sdk/client-dynamodb';

const client = new DynamoDBClient({
  region: 'ap-south-1',
  credentials: {
    accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY,
    secretAccessKey: process.env.REACT_APP_AWS_SECRET_KEY,
  },
});

// Save farmer profile
export const saveFarmer = async (farmerData) => {
  try {
    const params = {
      TableName: 'kalpa-farmers',
      Item: {
        phone: { S: farmerData.phone || 'unknown' },
        name: { S: farmerData.name || '' },
        village: { S: farmerData.village || '' },
        language: { S: farmerData.language || '' },
        crops: { S: farmerData.crops || '' },
        district: { S: farmerData.district || '' },
        surroundings: { S: farmerData.surroundings || '' },
        createdAt: { S: new Date().toISOString() },
      },
    };
    await client.send(new PutItemCommand(params));
    console.log('Farmer saved to DynamoDB!');
    return true;
  } catch (error) {
    console.error('DynamoDB error:', error);
    return false;
  }
};

// Save farm details
export const saveFarm = async (phone, farm, farmIndex) => {
  try {
    const params = {
      TableName: 'kalpa-farms',
      Item: {
        farmId: { S: `${phone}-farm-${farmIndex}` },
        phone: { S: phone },
        farmName: { S: farm.farmName || '' },
        farmCrops: { S: farm.farmCrops || '' },
        farmSize: { S: farm.farmSize || '' },
        farmSoil: { S: farm.farmSoil || '' },
        farmWater: { S: farm.farmWater || '' },
        farmIndex: { N: farmIndex.toString() },
        createdAt: { S: new Date().toISOString() },
      },
    };
    await client.send(new PutItemCommand(params));
    console.log('Farm ' + farmIndex + ' saved with crops: ' + farm.farmCrops);
    return true;
  } catch (error) {
    console.error('Farm save error:', error);
    return false;
  }
};

// Get farmer by phone
export const getFarmer = async (phone) => {
  try {
    const params = {
      TableName: 'kalpa-farmers',
      Key: {
        phone: { S: phone },
      },
    };
    const result = await client.send(new GetItemCommand(params));
    return result.Item;
  } catch (error) {
    console.error('Get farmer error:', error);
    return null;
  }
};

// Get all farms for a farmer by phone
export const getFarms = async (phone) => {
  try {
    const params = {
      TableName: 'kalpa-farms',
      KeyConditionExpression: 'phone = :phone',
      ExpressionAttributeValues: {
        ':phone': { S: phone },
      },
    };
    
    const result = await client.send(new QueryCommand(params));
    
    if (result.Items && result.Items.length > 0) {
      const farms = result.Items.map((item) => ({
        farmName: item.farmName?.S || '',
        farmCrops: item.farmCrops?.S || '',
        farmSize: item.farmSize?.S || '',
        farmSoil: item.farmSoil?.S || '',
        farmWater: item.farmWater?.S || '',
        farmIndex: item.farmIndex?.N ? parseInt(item.farmIndex.N) : 0,
      }));
      
      farms.sort((a, b) => a.farmIndex - b.farmIndex);
      
      console.log('Loaded farms:', farms);
      return farms;
    }
    return [];
  } catch (error) {
    console.error('Get farms error:', error);
    return [];
  }
};

