import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// 🔥 GET all employees OR single employee
export async function GET(req) {
  try {
    const client = await clientPromise;
    const db = client.db("mydb");

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    // 👉 SINGLE EMPLOYEE
    if (id && id !== "undefined") {
      const employee = await db
        .collection("employees")
        .findOne({ _id: new ObjectId(id) });

      if (!employee) {
        return Response.json(
          { error: "Employee not found" },
          { status: 404 }
        );
      }

      return Response.json(employee);
    }

    // 👉 ALL EMPLOYEES
    const employees = await db.collection("employees").find({}).toArray();
    return Response.json(employees);

  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}


// 🔥 CREATE employee
export async function POST(req) {
  try {
    const body = await req.json();

    const client = await clientPromise;
    const db = client.db("mydb");

    const result = await db.collection("employees").insertOne({
      ...body,
      createdAt: new Date(),
    });

    return Response.json(result);

  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}


// 🔥 DELETE employee
export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id || id === "undefined") {
      return Response.json(
        { error: "Missing or invalid ID" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("mydb");

    const result = await db
      .collection("employees")
      .deleteOne({ _id: new ObjectId(id) });

    return Response.json(result);

  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}


// 🔥 UPDATE employee
export async function PUT(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id || id === "undefined") {
      return Response.json(
        { error: "Missing or invalid ID" },
        { status: 400 }
      );
    }

    const body = await req.json();

    const client = await clientPromise;
    const db = client.db("mydb");

    const result = await db.collection("employees").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          ...body,
        },
      }
    );

    return Response.json(result);

  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}