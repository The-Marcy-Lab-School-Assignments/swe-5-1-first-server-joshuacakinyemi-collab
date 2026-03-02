# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:

When a **server application** starts listening, it actively listens for incoming connections from a host on a **specific** port. Three roles can appear when a server application is listening. The **host** is the **network address** of the manchine that runs the server, the **port** is a number that **identifies** a specific application the host is using to run the server, and **localhost** is your own computer when your server is running **locally**.
---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:

callback passed to `http.createServer((req, res) => { ... })` comes with two **parameters**: `req`, which contains **information** about the incoming request, and `res`, which **sends data back** to the client based on the request. An example of a req is `req.query`, which captures **query strings**, the key=value pairs after the ? in a URL, and an example of res is `res.end` that used to **end** the response and **signal** to the client that the response is complete.
---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:

**Routing** is when the server responds differently based on the **requested endpoint**. You can implement it using `node:http,` by using a **conditional** based on the `req.url` and `req.method` of the request. When making an if-statement, it’s better to use **return** after calling `res.end()`
Since Node will throw an **error** because once you've called res.end(), the response is closed, you can't **write** to it again.
