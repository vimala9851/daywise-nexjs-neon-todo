import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { taskSchema } from "@/lib/validations";

export async function GET(_request: NextRequest, {params}:{params:Promise<{id:string}>}) {
  const user=await getSession();
  if(!user) return NextResponse.json({error:"Unauthorized"},{status:401});
  const {id}=await params;
  const task=await prisma.task.findFirst({where:{id,ownerId:user.id}});
  if(!task) return NextResponse.json({error:"Task not found"},{status:404});
  return NextResponse.json(task);
}

export async function PATCH(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
  const user=await getSession();
  if(!user) return NextResponse.json({error:"Unauthorized"},{status:401});
  if(user.role!=="EMPLOYEE") return NextResponse.json({error:"Forbidden"},{status:403});
  const {id}=await params;
  const parsed=taskSchema.safeParse(await request.json());
  if(!parsed.success) return NextResponse.json({error:parsed.error.issues[0]?.message},{status:400});
  const updated=await prisma.task.updateMany({where:{id,ownerId:user.id},data:{...parsed.data,dueDate:new Date(`${parsed.data.dueDate}T00:00:00.000Z`)}});
  if(!updated.count) return NextResponse.json({error:"Task not found"},{status:404});
  return NextResponse.json({success:true});
}

export async function DELETE(_request:NextRequest,{params}:{params:Promise<{id:string}>}) {
  const user=await getSession();
  if(!user) return NextResponse.json({error:"Unauthorized"},{status:401});
  if(user.role!=="EMPLOYEE") return NextResponse.json({error:"Forbidden"},{status:403});
  const {id}=await params;
  const deleted=await prisma.task.deleteMany({where:{id,ownerId:user.id}});
  if(!deleted.count) return NextResponse.json({error:"Task not found"},{status:404});
  return NextResponse.json({success:true});
}
