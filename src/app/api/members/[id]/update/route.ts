import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Member from "@/models/member";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const {
    newAmount,
    newPlanStartDate,
    newReceiverName,
    newUtr,
    newPaymentMode,
    newDuration,
  } = await req.json();
  const memberId = params.id;

  try {
    await dbConnect();

    const member = await Member.findById(memberId);

    if (!member) {
      return NextResponse.json(
        { message: "Member not found" },
        { status: 404 }
      );
    }

    if (!member.previousPlan) {
      member.previousPlan = [];
    }

    member.previousPlan.push({
      amount: member.amount,
      utr: member.utr,
      receiverName: member.receiverName,
      paymentMode: member.paymentMode,
      duration: member.duration,
    });

    member.amount = newAmount;
    member.planStarted = newPlanStartDate;
    member.receiverName = newReceiverName;
    member.utr = newUtr;
    member.paymentMode = newPaymentMode;
    member.duration = newDuration;
    member.verified = true;

    await member.save();

    return NextResponse.json({ message: "Plan updated successfully" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { message: "Failed to update member's plan", error: message },
      { status: 500 }
    );
  }
}
