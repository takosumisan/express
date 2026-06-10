const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://2401140061:keny21381521JPNosk@cluster0.c88ilfq.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(uri);

async function main() {
  await client.connect();
  const database = client.db('notes');
  const notes = database.collection('notes');

  const result = await notes.insertMany([
    { id: 1, title: 'ノート1のタイトル', subTitle: 'ノート1のサブタイトルです', bodyText: 'ノート1の本文です' },
    { id: 2, title: 'ノート2のタイトル', subTitle: 'ノート2のサブタイトルです', bodyText: 'ノート2の本文です' },
    { id: 3, title: 'ノート3のタイトル', subTitle: 'ノート3のサブタイトルです', bodyText: 'ノート3の本文です' }
  ]);
  console.log(`${result.insertedCount}件挿入しました`);
}

main()
  .catch(console.error)
  .finally(() => client.close());