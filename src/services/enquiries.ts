import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Enquiry } from "@/types/enquiry";

export async function submitEnquiry(enquiry: Enquiry): Promise<void> {
  if (!db) throw new Error("Enquiry submission is not configured. Please contact us by email.");

  await addDoc(collection(db, "enquiries"), {
    ...enquiry,
    createdAt: serverTimestamp(),
  });
}
