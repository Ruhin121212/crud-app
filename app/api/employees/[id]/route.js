import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function PUT(req, { params }) {
  try {
    const body = await req.json();

    console.log("UPDATE ID:", params.id);
    console.log("UPDATE BODY:", body);

    const client = await clientPromise;
    const db = client.db("mydb");

    const result = await db.collection("employees").updateOne(
      { _id: new ObjectId(params.id) },
      { $set: body }
    );

    console.log("UPDATE RESULT:", result);

    return Response.json(result);
  } catch (error) {
    console.log("UPDATE ERROR:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}