# Vercel Static Deployment Checklist

Use this checklist in the Vercel dashboard for the quiz.ubs project.

## 1. Import project
- Go to Vercel dashboard
- Click Add New → Project
- Choose the GitHub repository: `muhammadfarrasnaufal/quiz.ubs`
- Keep the project root as the repository root

## 2. Project settings
On the project configuration page, make sure these are set:
- Framework Preset: `Other`
- Root Directory: leave blank or set to `.`
- Build Command: leave blank
- Output Directory: `.`
- Install Command: leave blank

## 3. Important: do not use these values
- Do not set a serverless function or custom server entry
- Do not set `server.js` as the main runtime target
- Do not choose a Node framework preset for this static app

## 4. Deploy
- Click Deploy
- Wait for the build to complete
- Confirm the site loads successfully

## 5. Check final behavior
The deployed site should load the quiz landing page from the root path.

## 6. If deployment still fails
- Remove any old Vercel project settings that still point to a server function
- Re-import the repo cleanly
- Reapply the static settings above
- Redeploy

## 7. Notes
This project is a static HTML/CSS/JS site and does not require a build step.
The local Vercel-compatible check was validated by serving the repo via a simple static server and opening the page successfully.
