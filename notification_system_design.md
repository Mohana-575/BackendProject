# Campus Notification System Design

## Stage 1 - API Design

### Get All Notifications

GET /notifications

### Get Notification By ID

GET /notifications/:id

### Create Notification

POST /notifications

Request:

```json
{
  "title": "Placement Drive",
  "message": "Amazon Hiring",
  "type": "placement"
}
```

### Mark Notification As Read

PATCH /notifications/:id/read

### Delete Notification

DELETE /notifications/:id

### Real-Time Updates

Use WebSocket or Server-Sent Events (SSE) to push notifications instantly to users.

---

## Stage 2 - Database Design

### Users Table

| Column | Type    |
| ------ | ------- |
| id     | INT     |
| name   | VARCHAR |
| email  | VARCHAR |

### Notifications Table

| Column     | Type      |
| ---------- | --------- |
| id         | INT       |
| user_id    | INT       |
| title      | VARCHAR   |
| message    | TEXT      |
| type       | VARCHAR   |
| is_read    | BOOLEAN   |
| created_at | TIMESTAMP |

### Scaling

* Use indexes for faster queries.
* Use partitioning for large datasets.
* Use replication for read scalability.

---

## Stage 3 - Query Optimization

Query:

```sql
SELECT *
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt DESC;
```

Problem:

* Full table scan on large datasets.
* Sorting becomes expensive.

Solution:

```sql
CREATE INDEX idx_notifications
ON notifications(studentID,isRead,createdAt DESC);
```

Reason:

A composite index matches the query pattern and improves performance.

---

## Stage 4 - Performance Improvements

### Pagination

```sql
LIMIT 20 OFFSET 0;
```

### Redis Cache

Store:

* Latest notifications
* Unread notification count

### Read Replicas

Use read replicas to handle heavy read traffic.

### Archive Old Data

Move old notifications to archive tables.

---

## Stage 5 - Reliable Notification Delivery

Problem:

If email sending fails after database update, the system becomes inconsistent.

Solution:

Use a message queue.

Examples:

* RabbitMQ
* Apache Kafka
* AWS SQS

Flow:

API → Queue → Worker → Email/Push Notification

Add retry logic and dead-letter queues (DLQ).

---

## Stage 6 - Priority Inbox

Priority Score:

Priority Score = Type Weight + Recency Weight

Example Weights:

| Type      | Weight |
| --------- | ------ |
| Placement | 10     |
| Academic  | 8      |
| Event     | 5      |

Algorithm:

1. Calculate score.
2. Sort notifications by score.
3. Return top 10 notifications.

Pseudo Code:

```javascript
score = typeWeight + recencyWeight;

sortDescending();

return top10;
```
