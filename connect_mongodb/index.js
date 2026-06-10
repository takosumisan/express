const { MongoClient } = require('mongodb');

const url = 'mongodb+srv://2401140061:keny21381521JPNosk@cluster0.c88ilfq.mongodb.net/?appName=Cluster0';

const client = new MongoClient(url);

const dbName = 'mydb';

async function main() {
  await client.connect();
  console.log('MongoDBに接続しました');

  const db = client.db(dbName);
  const collection = db.collection('documents');

  const insertResult = await collection.insertOne({ name: 'テスト', createdAt: new Date() });
  console.log('挿入しました:', insertResult.insertedId);

  const findResult = await collection.find({}).toArray();
  console.log('取得結果:', findResult);

  return '完了';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());