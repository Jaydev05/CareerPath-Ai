// Level 1 Questions
export const level1Questions = {
  mcqs: [
    { id: 'l1m1', question: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], correctAnswer: 1 },
    { id: 'l1m2', question: 'Which data structure uses LIFO principle?', options: ['Queue', 'Stack', 'Tree', 'Graph'], correctAnswer: 1 },
    { id: 'l1m3', question: 'What is a primary key in DBMS?', options: ['Unique identifier', 'Foreign key', 'Composite key', 'Candidate key'], correctAnswer: 0 },
    { id: 'l1m4', question: 'OSI model has how many layers?', options: ['5', '6', '7', '8'], correctAnswer: 2 },
    { id: 'l1m5', question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks Text Mark Language'], correctAnswer: 0 },
    { id: 'l1m6', question: 'Which sorting algorithm has best case O(n)?', options: ['Bubble Sort', 'Quick Sort', 'Merge Sort', 'Insertion Sort'], correctAnswer: 3 },
    { id: 'l1m7', question: 'What is inheritance in OOP?', options: ['Data hiding', 'Code reusability', 'Polymorphism', 'Encapsulation'], correctAnswer: 1 },
    { id: 'l1m8', question: 'TCP operates at which layer?', options: ['Application', 'Transport', 'Network', 'Data Link'], correctAnswer: 1 },
    { id: 'l1m9', question: 'What is normalization in DBMS?', options: ['Data redundancy removal', 'Data insertion', 'Data deletion', 'Data searching'], correctAnswer: 0 },
    { id: 'l1m10', question: 'Which is not a programming paradigm?', options: ['Procedural', 'Functional', 'Sequential', 'Object-Oriented'], correctAnswer: 2 },
    { id: 'l1m11', question: 'What is a deadlock?', options: ['Process waiting indefinitely', 'Process termination', 'Memory leak', 'CPU scheduling'], correctAnswer: 0 },
    { id: 'l1m12', question: 'REST stands for?', options: ['Representational State Transfer', 'Remote State Transfer', 'Real State Transfer', 'Resource State Transfer'], correctAnswer: 0 },
    { id: 'l1m13', question: 'Which is a NoSQL database?', options: ['MySQL', 'MongoDB', 'PostgreSQL', 'Oracle'], correctAnswer: 1 },
    { id: 'l1m14', question: 'What is Big O notation used for?', options: ['Time complexity', 'Space complexity', 'Both', 'Neither'], correctAnswer: 2 },
    { id: 'l1m15', question: 'Git is a ___ control system', options: ['Version', 'Database', 'Network', 'Operating'], correctAnswer: 0 },
    { id: 'l1m16', question: 'Which is a front-end framework?', options: ['Django', 'React', 'Flask', 'Express'], correctAnswer: 1 },
    { id: 'l1m17', question: 'What does API stand for?', options: ['Application Programming Interface', 'Advanced Programming Interface', 'Applied Programming Interface', 'Automated Programming Interface'], correctAnswer: 0 },
    { id: 'l1m18', question: 'Which language is used for styling web pages?', options: ['HTML', 'JavaScript', 'CSS', 'Python'], correctAnswer: 2 },
    { id: 'l1m19', question: 'What is encapsulation?', options: ['Data binding', 'Data hiding', 'Data sharing', 'Data duplication'], correctAnswer: 1 },
    { id: 'l1m20', question: 'Which is not a loop structure?', options: ['for', 'while', 'do-while', 'switch'], correctAnswer: 3 }
  ],
  shortTheory: [
    { id: 'l1st1', question: 'Explain the difference between stack and queue.' },
    { id: 'l1st2', question: 'What is the purpose of a constructor in OOP?' },
    { id: 'l1st3', question: 'Describe the OSI model briefly.' }
  ],
  problemSolving: [
    { id: 'l1ps1', question: 'Write a function to reverse a linked list.' },
    { id: 'l1ps2', question: 'Implement binary search in any programming language.' }
  ],
  personal: [
    { id: 'l1pr1', question: 'Why are you interested in computer science? Share your motivation and career goals.' }
  ]
};

// Level 2 Questions
export const level2Questions = {
  mcqs: [
    { id: 'l2m1', question: 'What is the space complexity of merge sort?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], correctAnswer: 1 },
    { id: 'l2m2', question: 'Which tree traversal uses a queue?', options: ['Inorder', 'Preorder', 'Postorder', 'Level-order'], correctAnswer: 3 },
    { id: 'l2m3', question: 'ACID properties in DBMS include?', options: ['Atomicity', 'Consistency', 'Isolation', 'All of these'], correctAnswer: 3 },
    { id: 'l2m4', question: 'What is polymorphism?', options: ['Multiple forms', 'Single form', 'No form', 'Static form'], correctAnswer: 0 },
    { id: 'l2m5', question: 'Which protocol is connectionless?', options: ['TCP', 'UDP', 'HTTP', 'FTP'], correctAnswer: 1 },
    { id: 'l2m6', question: 'What is a hash collision?', options: ['Two keys map to same index', 'Hash function error', 'Memory overflow', 'Data corruption'], correctAnswer: 0 },
    { id: 'l2m7', question: 'Which is a supervised learning algorithm?', options: ['K-means', 'Linear Regression', 'PCA', 'Apriori'], correctAnswer: 1 },
    { id: 'l2m8', question: 'What is virtual memory?', options: ['Extended RAM', 'Cache memory', 'ROM', 'Secondary storage'], correctAnswer: 0 },
    { id: 'l2m9', question: 'Which sorting is NOT comparison-based?', options: ['Quick sort', 'Radix sort', 'Merge sort', 'Heap sort'], correctAnswer: 1 },
    { id: 'l2m10', question: 'What is GraphQL?', options: ['Database', 'Query language for APIs', 'Programming language', 'Web server'], correctAnswer: 1 },
    { id: 'l2m11', question: 'Docker is used for?', options: ['Containerization', 'Version control', 'Testing', 'Deployment only'], correctAnswer: 0 },
    { id: 'l2m12', question: 'What is a RESTful API constraint?', options: ['Stateless', 'Stateful', 'Session-based', 'Cookie-based'], correctAnswer: 0 },
    { id: 'l2m13', question: 'B+ tree is used in?', options: ['Memory management', 'Database indexing', 'Network routing', 'File compression'], correctAnswer: 1 },
    { id: 'l2m14', question: 'What is middleware?', options: ['Software between OS and applications', 'Hardware component', 'Database layer', 'UI framework'], correctAnswer: 0 },
    { id: 'l2m15', question: 'Which is an asymmetric encryption?', options: ['AES', 'DES', 'RSA', '3DES'], correctAnswer: 2 },
    { id: 'l2m16', question: 'Kubernetes is used for?', options: ['Container orchestration', 'Code compilation', 'Database management', 'Web hosting'], correctAnswer: 0 },
    { id: 'l2m17', question: 'What is CAP theorem?', options: ['Database consistency model', 'Network protocol', 'Algorithm design', 'Security principle'], correctAnswer: 0 },
    { id: 'l2m18', question: 'WebSocket provides?', options: ['Full-duplex communication', 'Half-duplex', 'Simplex', 'Broadcast only'], correctAnswer: 0 },
    { id: 'l2m19', question: 'What is dependency injection?', options: ['Design pattern', 'Database technique', 'Network protocol', 'Testing method'], correctAnswer: 0 },
    { id: 'l2m20', question: 'Which is a message queue?', options: ['Redis', 'RabbitMQ', 'MongoDB', 'PostgreSQL'], correctAnswer: 1 },
    { id: 'l2m21', question: 'What is sharding?', options: ['Database partitioning', 'Code splitting', 'Memory allocation', 'Network routing'], correctAnswer: 0 },
    { id: 'l2m22', question: 'Microservices communicate via?', options: ['APIs', 'Shared database', 'File system', 'Memory'], correctAnswer: 0 },
    { id: 'l2m23', question: 'What is CI/CD?', options: ['Continuous Integration/Deployment', 'Code Integration/Design', 'Central Integration/Distribution', 'Compiled Integration/Development'], correctAnswer: 0 },
    { id: 'l2m24', question: 'OAuth is used for?', options: ['Authorization', 'Authentication', 'Encryption', 'Compression'], correctAnswer: 0 },
    { id: 'l2m25', question: 'What is a singleton pattern?', options: ['One instance only', 'Multiple instances', 'No instances', 'Dynamic instances'], correctAnswer: 0 }
  ],
  shortTheory: [
    { id: 'l2st1', question: 'Explain the difference between TCP and UDP.' },
    { id: 'l2st2', question: 'What is the purpose of indexing in databases?' }
  ],
  longTheory: [
    { id: 'l2lt1', question: 'Describe the SDLC phases and their importance in software development.' }
  ],
  aptitude: [
    { id: 'l2apt1', question: 'If a system can process 100 requests per second, how many can it process in 5 minutes?', options: ['6000', '30000', '60000', '300000'], correctAnswer: 1 },
    { id: 'l2apt2', question: 'A database has 1 million records. Binary search will take maximum how many comparisons?', options: ['10', '20', '100', '1000'], correctAnswer: 1 },
    { id: 'l2apt3', question: 'If a task takes 2 hours with 4 cores, how long with 8 cores (assuming perfect parallelization)?', options: ['30 min', '1 hour', '1.5 hours', '2 hours'], correctAnswer: 1 }
  ],
  personal: [
    { id: 'l2pr1', question: 'Describe a technical project you worked on and the challenges you faced.' },
    { id: 'l2pr2', question: 'What emerging technology interests you the most and why?' }
  ]
};

// Level 3 Questions
export const level3Questions = {
  mcqs: [
    { id: 'l3m1', question: 'What is the time complexity of finding strongly connected components?', options: ['O(V)', 'O(V+E)', 'O(V²)', 'O(E log V)'], correctAnswer: 1 },
    { id: 'l3m2', question: 'Which consensus algorithm does Bitcoin use?', options: ['Raft', 'Paxos', 'Proof of Work', 'PBFT'], correctAnswer: 2 },
    { id: 'l3m3', question: 'What is the CAP theorem impossible combination?', options: ['Consistency + Availability', 'Consistency + Partition tolerance', 'All three together', 'Availability + Partition tolerance'], correctAnswer: 2 },
    { id: 'l3m4', question: 'In distributed systems, what is eventual consistency?', options: ['Immediate consistency', 'Consistency over time', 'No consistency', 'Partial consistency'], correctAnswer: 1 },
    { id: 'l3m5', question: 'What is the purpose of a load balancer?', options: ['Distribute traffic', 'Store data', 'Authenticate users', 'Compress data'], correctAnswer: 0 },
    { id: 'l3m6', question: 'Which algorithm is used in Git for version control?', options: ['Merkle tree', 'B-tree', 'AVL tree', 'Red-Black tree'], correctAnswer: 0 },
    { id: 'l3m7', question: 'What is a lambda function in AWS?', options: ['Serverless compute', 'Database', 'Storage service', 'Network service'], correctAnswer: 0 },
    { id: 'l3m8', question: 'Time complexity of Dijkstra with min-heap?', options: ['O(V²)', 'O(E log V)', 'O(V + E)', 'O(V log V)'], correctAnswer: 1 },
    { id: 'l3m9', question: 'What is the Byzantine Generals Problem?', options: ['Distributed consensus', 'Network routing', 'Data compression', 'Memory management'], correctAnswer: 0 },
    { id: 'l3m10', question: 'Which is NOT a MapReduce phase?', options: ['Map', 'Shuffle', 'Sort', 'Reduce'], correctAnswer: 2 },
    { id: 'l3m11', question: 'What is CQRS pattern?', options: ['Command Query Responsibility Segregation', 'Concurrent Query Response System', 'Central Query Resource Service', 'Cached Query Result Store'], correctAnswer: 0 },
    { id: 'l3m12', question: 'In machine learning, what is overfitting?', options: ['Model too complex', 'Model too simple', 'Perfect fit', 'No fit'], correctAnswer: 0 },
    { id: 'l3m13', question: 'What is CORS?', options: ['Cross-Origin Resource Sharing', 'Central Origin Request System', 'Cached Origin Resource Service', 'Compiled Origin Response Standard'], correctAnswer: 0 },
    { id: 'l3m14', question: 'Which protocol does Kafka use?', options: ['HTTP', 'TCP', 'UDP', 'MQTT'], correctAnswer: 1 },
    { id: 'l3m15', question: 'What is gRPC?', options: ['RPC framework', 'Database', 'Message queue', 'Cache system'], correctAnswer: 0 },
    { id: 'l3m16', question: 'Time complexity of Floyd-Warshall?', options: ['O(V²)', 'O(V³)', 'O(V²E)', 'O(VE)'], correctAnswer: 1 },
    { id: 'l3m17', question: 'What is blue-green deployment?', options: ['Zero-downtime deployment', 'Database strategy', 'Testing method', 'Security approach'], correctAnswer: 0 },
    { id: 'l3m18', question: 'Which is a time-series database?', options: ['MySQL', 'InfluxDB', 'Redis', 'Neo4j'], correctAnswer: 1 },
    { id: 'l3m19', question: 'What is the actor model?', options: ['Concurrency model', 'Design pattern', 'Database model', 'Network model'], correctAnswer: 0 },
    { id: 'l3m20', question: 'What is WebAssembly?', options: ['Binary instruction format', 'JavaScript framework', 'Web server', 'Database'], correctAnswer: 0 },
    { id: 'l3m21', question: 'Which consistency model is strongest?', options: ['Linearizability', 'Eventual', 'Causal', 'Sequential'], correctAnswer: 0 },
    { id: 'l3m22', question: 'What is the purpose of etcd?', options: ['Distributed key-value store', 'Message queue', 'Cache', 'Database'], correctAnswer: 0 },
    { id: 'l3m23', question: 'What is tail recursion optimization?', options: ['Convert recursion to iteration', 'Increase stack size', 'Parallel execution', 'Memory allocation'], correctAnswer: 0 },
    { id: 'l3m24', question: 'Which is a column-family database?', options: ['MongoDB', 'Cassandra', 'Redis', 'SQLite'], correctAnswer: 1 },
    { id: 'l3m25', question: 'What is the N+1 query problem?', options: ['Performance issue', 'Security flaw', 'Data corruption', 'Network error'], correctAnswer: 0 },
    { id: 'l3m26', question: 'What is idempotency in APIs?', options: ['Same result on multiple calls', 'Different results', 'Random results', 'Cached results'], correctAnswer: 0 },
    { id: 'l3m27', question: 'Which is a graph database?', options: ['PostgreSQL', 'Neo4j', 'MongoDB', 'Redis'], correctAnswer: 1 },
    { id: 'l3m28', question: 'What is eventual consistency in NoSQL?', options: ['Data becomes consistent over time', 'Immediate consistency', 'No consistency', 'Partial consistency'], correctAnswer: 0 },
    { id: 'l3m29', question: 'What is the purpose of a CDN?', options: ['Content delivery', 'Data storage', 'Authentication', 'Encryption'], correctAnswer: 0 },
    { id: 'l3m30', question: 'What is backpressure in reactive systems?', options: ['Flow control mechanism', 'Error handling', 'Load balancing', 'Caching strategy'], correctAnswer: 0 }
  ],
  longTheory: [
    { id: 'l3lt1', question: 'Explain microservices architecture, its advantages, challenges, and when to use it over monolithic architecture.' },
    { id: 'l3lt2', question: 'Discuss distributed systems challenges including consistency, availability, and partition tolerance. Provide real-world examples.' }
  ],
  problemSolving: [
    { id: 'l3ps1', question: 'Design a URL shortening service like bit.ly. Explain database schema, API design, and scaling strategy.' },
    { id: 'l3ps2', question: 'Implement an LRU (Least Recently Used) cache with O(1) operations.' },
    { id: 'l3ps3', question: 'Design a rate limiter for an API. Discuss various approaches and their trade-offs.' },
    { id: 'l3ps4', question: 'Write an algorithm to detect cycles in a directed graph.' },
    { id: 'l3ps5', question: 'Design a distributed key-value store. Explain partitioning, replication, and consistency models.' }
  ],
  personal: [
    { id: 'l3pr1', question: 'Describe a complex technical problem you solved. What was your approach and what did you learn?' },
    { id: 'l3pr2', question: 'Where do you see yourself in 5 years in your technical career? What domains interest you?' },
    { id: 'l3pr3', question: 'How do you stay updated with rapidly changing technology? Discuss your learning methodology.' }
  ]
};

export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
