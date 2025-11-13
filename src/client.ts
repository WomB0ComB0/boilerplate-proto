import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import * as path from 'path';

const PROTO_PATH = path.join(__dirname, '../proto/service.proto');

// Load proto file
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const protoDescriptor = grpc.loadPackageDefinition(packageDefinition) as any;
const exampleProto = protoDescriptor.example;

// Create client
const client = new exampleProto.GreeterService(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

// 1. Unary call
console.log('\n=== Unary Call ===');
client.sayHello({ name: 'World' }, (err: any, response: any) => {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('Response:', response);
});

// 2. Server streaming call
console.log('\n=== Server Streaming ===');
const streamCall = client.sayHelloStream({ name: 'Stream User' });

streamCall.on('data', (response: any) => {
  console.log('Received:', response);
});

streamCall.on('end', () => {
  console.log('Stream ended');
});

streamCall.on('error', (err: any) => {
  console.error('Stream error:', err);
});

// 3. Bidirectional streaming call
console.log('\n=== Bidirectional Streaming ===');
const biStreamCall = client.sayHelloBidirectional();

biStreamCall.on('data', (response: any) => {
  console.log('Received:', response);
});

biStreamCall.on('end', () => {
  console.log('Bidirectional stream ended');
});

// Send messages
const names = ['Alice', 'Bob', 'Charlie'];
names.forEach((name, index) => {
  setTimeout(() => {
    biStreamCall.write({ name });
    if (index === names.length - 1) {
      biStreamCall.end();
    }
  }, index * 1000);
});
