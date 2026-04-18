"use server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { productSchema } from "./product-validations";
import { success, z } from "zod";
import { db } from "@/db";
import { products } from "@/db/schema";
import { FormState } from "@/app/types";
import { eq, sql } from "drizzle-orm";
import { refresh, revalidatePath } from "next/cache";


/*type FormState = {
  success: boolean;
  errors?: Record<string, string[]>;
  message: string;
};*/

export const addProductAction = async (prevState: FormState, formData: FormData): Promise<FormState> => {
  console.log(formData);

  // auth
  try {
    const {userId,orgId} = await auth();
    if(!userId){
      return{
        success: false,
        errors: {},
        message: "You must be signed in to submit a product.",
      }
    }
    if(!orgId){
      return{
        success: false,
        errors: {},
        message: "You must be a member or an organization to submit a product.",
      }
    }
    console.log(`User id: ${userId} - OrgId: ${orgId}`)
    // data

    const user = await currentUser();
    const userEmail = user?.primaryEmailAddress?.emailAddress || "anonymous";

    const rawData = Object.fromEntries(formData.entries());
    
    // validate the data
    const validatedData = productSchema.safeParse(rawData);
    
    if(!validatedData.success){
      console.log(validatedData.error.flatten().fieldErrors);
      return {
        success: false,
        errors: validatedData.error.flatten().fieldErrors,
        //fieldErrors,
        message: "Invalid data",
      };
    }

    const {name, slug, tagline, description, websiteUrl, tags} = validatedData.data
    const tagsArray = tags ? tags.filter((tag)=>typeof tag === "string") : [];

    // transform the data
    await db.insert(products).values({name, slug, tagline, description, websiteUrl, tags:tagsArray, status:"pending",submittedBy:userEmail,userId,organizationId:orgId,})

    refresh();

    return {
      success: true,
      message: "Product submitted successfully!. It will be reviewed shortly.",
      errors: {},
    }


  } catch (error) {
    console.error("DB Error:", error);
    if (error  instanceof z.ZodError) {
      return{
        success: false,
        errors: error.flatten().fieldErrors,
        message: "Validation failed. Please, check the form.",
      };
    };
    return{
        success: false,
        errors: {},
        message: "Failed to submit product.",
      };

  }
};


export const upvoteProductAction = async(productId:number) => {
  try {
    const {userId,orgId} = await auth();
    if(!userId){
      console.log( "User not signed in")
      return{
        success: false,
        errors: {},
        message: "You must be signed in to submit a product.",
      }
    }
    if(!orgId){
      console.log("User is not a member of an organization")
      return{
        success: false,
        errors: {},
        message: "You must be a member or an organization to submit a product.",
      }
    }

    await db
      .update(products)
      .set({voteCount: sql `GREATEST(0,vote_count+1)`})
      .where(eq(products.id, productId));
      
      revalidatePath("/")
    
    return {
      success: true,
      message: "Product upvoted succesfully",
      errors: {},
    }

  } catch (error) {
    if (error instanceof Error){
      console.error("DETALLE DEL ERROR:", error.message);
    }
    
    return {
      success: false,
      message: "Failed to upvote product",
      voteCount: 0,
      errors: {},
    }
    
  }
}


export const downvoteProductAction = async(productId:number) => {
  try {
    const {userId,orgId} = await auth();
    if(!userId){
      console.log( "User not signed in")
      return{
        success: false,
        errors: {},
        message: "You must be signed in to submit a product.",
      }
    }
    if(!orgId){
      console.log("User is not a member of an organization")
      return{
        success: false,
        errors: {},
        message: "You must be a member or an organization to submit a product.",
      }
    }

    await db
      .update(products)
      .set({voteCount: sql `GREATEST(0,vote_count-1)`})
      .where(eq(products.id, productId));
      
      revalidatePath("/");
    
    return {
      success: true,
      message: "Product downvoted succesfully",
      errors:{}
    }

  } catch (error) {
    console.error("DETALLE DEL ERROR:", (error as Error).message);
    
    return {
      success: false,
      message: "Failed to downvote product",
      voteCount: 0,
      errors: {},
    }
    
  }
}
