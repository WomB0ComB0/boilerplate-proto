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

// Implement service methods
const sayHello = (call: any, callback: any) => {
  console.log('Received request:', call.request);
  callback(null, {
    message: `Hello, ${call.request.name}!`,
    count: 1,
  });
};

const sayHelloStream = (call: any) => {
  const name = call.request.name;
  let count = 0;

  const interval = setInterval(() => {
    count++;
    call.write({
      message: `Hello, ${name}! Stream message #${count}`,
      count: count,
    });

    if (count >= 5) {
      clearInterval(interval);
      call.end();
    }
  }, 1000);
};

const sayHelloBidirectional = (call: any) => {
  call.on('data', (request: any) => {
    console.log('Received:', request);
    call.write({
      message: `Echo: ${request.name}`,
      count: 1,
    });
  });

  call.on('end', () => {
    call.end();
  });
};

// Create and start server
const server = new grpc.Server();

server.addService(exampleProto.GreeterService.service, {
  sayHello,
  sayHelloStream,
  sayHelloBidirectional,
});

const PORT = '0.0.0.0:50051';
server.bindAsync(
  PORT,
  grpc.ServerCredentials.createInsecure(),
  (err, port) => {
    if (err) {
      console.error('Failed to bind server:', err);
      return;
    }
    console.log(`Server running at ${PORT}`);
  }
);
