import { WorkerMailer } from "worker-mailer";

interface Env {
  smtp_app_email?: string;
  smtp_app_password?: string;
}

interface ContactPayload {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  const { request, env } = context;

  if (!env.smtp_app_email || !env.smtp_app_password) {
    return Response.json(
      { ok: false, error: "SMTP credentials are not configured on this deployment." },
      { status: 500 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const projectType = (body.projectType ?? "Project Inquiry").trim();
  const message = (body.message ?? "").trim();

  if (!email || !message) {
    return Response.json(
      { ok: false, error: "Please provide your email and project details." },
      { status: 400 }
    );
  }

  try {
    const mailer = await WorkerMailer.connect({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      authType: "plain",
      credentials: {
        username: env.smtp_app_email,
        password: env.smtp_app_password
      }
    });

    await mailer.send({
      from: { name: "Portfolio Contact", email: env.smtp_app_email },
      to: { name: "Nikhil Chandurkar", email: env.smtp_app_email },
      reply: email,
      subject: `Portfolio Inquiry (${projectType}) — ${name || email}`,
      text: [
        `Name: ${name || "Not provided"}`,
        `Email: ${email}`,
        `Project Type: ${projectType}`,
        "",
        message
      ].join("\n")
    });

    return Response.json({ ok: true });
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Failed to send email";
    return Response.json({ ok: false, error: detail }, { status: 502 });
  }
};
