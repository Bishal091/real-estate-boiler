# GitHub Setup Instructions

Follow these steps to push your realestate-boilerplate project to GitHub.

## Step 1: Create a New Repository on GitHub

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the repository details:
   - **Repository name**: `realestate-boilerplate` (or your preferred name)
   - **Description**: "MERN stack real estate boilerplate with JWT authentication"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 2: Initialize Git in Your Project

Open your terminal in the project root directory and run:

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: MERN stack boilerplate with JWT auth"
```

## Step 3: Connect to GitHub Repository

After creating the repository on GitHub, you'll see instructions. Use these commands:

```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/realestate-boilerplate.git

# Or if you prefer SSH:
# git remote add origin git@github.com:YOUR_USERNAME/realestate-boilerplate.git

# Verify the remote was added
git remote -v
```

## Step 4: Push to GitHub

```bash
# Rename default branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

If you're prompted for credentials:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your GitHub password)

### Creating a Personal Access Token (if needed)

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name and select scopes: `repo` (full control of private repositories)
4. Click "Generate token"
5. Copy the token and use it as your password when pushing

## Step 5: Verify Your Push

1. Go to your GitHub repository page
2. You should see all your files including:
   - `server/` folder
   - `client/` folder
   - `package.json`
   - `README.md`
   - `.gitignore`
   - `.env.example`

## Important Notes

### ⚠️ Security Reminders

- **NEVER commit your `.env` file** - It's already in `.gitignore`
- **Always use `.env.example`** as a template for others
- Make sure sensitive data (JWT_SECRET, MONGO_URI) is not in your code

### 📝 .gitignore Check

Your `.gitignore` should include:
- `node_modules/`
- `client/node_modules/`
- `.env`
- Build files
- IDE files

### 🔄 Future Updates

When you make changes:

```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push
```

## Troubleshooting

### If you get "remote origin already exists"

```bash
# Remove existing remote
git remote remove origin

# Add it again with correct URL
git remote add origin https://github.com/YOUR_USERNAME/realestate-boilerplate.git
```

### If you get authentication errors

- Make sure you're using a Personal Access Token (not password)
- Check that your token has the correct permissions
- Try using SSH instead of HTTPS

### If you want to change the remote URL

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/realestate-boilerplate.git
```

## Next Steps After Pushing

1. **Add a description** to your GitHub repository
2. **Add topics/tags** like: `mern`, `react`, `nodejs`, `mongodb`, `jwt`, `authentication`
3. **Update README** if needed with your specific project details
4. **Set up branch protection** (optional, for production)
5. **Add collaborators** if working in a team

---

**Your project is now on GitHub! 🎉**

You can share the repository URL with others or use it for deployment on platforms like Vercel, Netlify, Render, or Railway.

