import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth";
import { revalidateProjectCatalog } from "@/lib/revalidate";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  try {
    await prisma.propertyCategory.delete({ where: { id } });
    revalidateProjectCatalog();
    return NextResponse.json({ deleted: true });
  } catch {
    return NextResponse.json(
      { error: "Cannot delete category that still has linked projects." },
      { status: 409 }
    );
  }
}
