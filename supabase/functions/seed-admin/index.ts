import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

    // Check if admin already exists
    const { data: existingUsers } =
      await supabaseAdmin.auth.admin.listUsers();
    const existingAdmin = existingUsers?.users?.find(
      (u) => u.email === "admin@cornu.com"
    );

    if (existingAdmin) {
      // Reset password to admin123 and ensure must_change_password is true
      await supabaseAdmin.auth.admin.updateUserById(existingAdmin.id, {
        password: "admin123",
      });
      await supabaseAdmin
        .from("profiles")
        .update({ must_change_password: true })
        .eq("user_id", existingAdmin.id);

      return new Response(
        JSON.stringify({ message: "Admin password reset to admin123" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Create admin user
    const { data: newUser, error } =
      await supabaseAdmin.auth.admin.createUser({
        email: "admin@cornu.com",
        password: "admin123",
        email_confirm: true,
        user_metadata: { full_name: "Administrador" },
      });

    if (error) throw error;

    // Update profile
    await supabaseAdmin
      .from("profiles")
      .update({ must_change_password: true, full_name: "Administrador" })
      .eq("user_id", newUser.user.id);

    // Assign admin role
    await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: newUser.user.id, role: "admin" });

    return new Response(
      JSON.stringify({ message: "Admin created", email: "admin@cornu.com" }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
