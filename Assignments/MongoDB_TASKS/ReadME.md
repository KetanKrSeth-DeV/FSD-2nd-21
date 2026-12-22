Microsoft Windows [Version 10.0.26300.10253]
(c) Microsoft Corporation. All rights reserved.

C:\Users\ketan>mongosh
Current Mongosh Log ID: 6b2a209a0b15d3e53faed8f1
Connecting to:          mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.14.1
Using MongoDB:          9.0.9
Using Mongosh:          2.14.1
mongosh 2.14.4 is available for download: https://www.mongodb.com/try/download/shell

For mongosh info see: https://www.mongodb.com/docs/mongodb-shell/

------
   The server generated these startup warnings when booting
   2026-12-21T14:58:18.227+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------

test> show dbs
admin    40.00 KiB
config   36.00 KiB
ketandb  68.00 KiB
local    72.00 KiB
test> use NewDB
switched to db NewDB
NewDB> db.createCollection("NewDocument")
{ ok: 1 }
NewDB> show collections
NewDocument
NewDB> db.NewDocument.insertMany([
| { name:'Ketan',age:20,rollno:626},
| { name:'Kavi',age:21,rollno:621},
| { name:'Keerti',age:20,rollno:624}
| ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b2a21960b15d3e53faed8f2'),
    '1': ObjectId('6b2a21960b15d3e53faed8f3'),
    '2': ObjectId('6b2a21960b15d3e53faed8f4')
  }
}
NewDB> db.NewDocument.find()
[
  {
    _id: ObjectId('6b2a21960b15d3e53faed8f2'),
    name: 'Ketan',
    age: 20,
    rollno: 626
  },
  {
    _id: ObjectId('6b2a21960b15d3e53faed8f3'),
    name: 'Kavi',
    age: 21,
    rollno: 621
  },
  {
    _id: ObjectId('6b2a21960b15d3e53faed8f4'),
    name: 'Keerti',
    age: 20,
    rollno: 624
  }
]
NewDB> db.NewDocument.find({age:{$gt:20}})
[
  {
    _id: ObjectId('6b2a21960b15d3e53faed8f3'),
    name: 'Kavi',
    age: 21,
    rollno: 621
  }
]
NewDB> db.NewDocument.updateOne(
| {rollno:626},
| {$set: {age:21}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
NewDB> db.NewDocument.find()
[
  {
    _id: ObjectId('6b2a21960b15d3e53faed8f2'),
    name: 'Ketan',
    age: 21,
    rollno: 626
  },
  {
    _id: ObjectId('6b2a21960b15d3e53faed8f3'),
    name: 'Kavi',
    age: 21,
    rollno: 621
  },
  {
    _id: ObjectId('6b2a21960b15d3e53faed8f4'),
    name: 'Keerti',
    age: 20,
    rollno: 624
  }
]
NewDB> db.NewDocument.deleteOne({name:'Kavi'})
{ acknowledged: true, deletedCount: 1 }
NewDB>