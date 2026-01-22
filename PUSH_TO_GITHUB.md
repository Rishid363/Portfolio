# 📤 Push Your Portfolio to GitHub - Step by Step

## ⚠️ Git is Not Installed Yet

To push your code to GitHub, you need to install Git first.

---

## Step 1️⃣: Install Git

1. **Download Git for Windows**: https://git-scm.com/download/win
2. **Run the installer** and follow the default options
3. **Restart your terminal/PowerShell** after installation
4. **Verify installation** by running: `git --version`

---

## Step 2️⃣: Create GitHub Repository

1. Go to https://github.com/new
2. **Repository name**: `portfolio` or `riishi-portfolio`
3. **Description**: "My interactive portfolio with animations and responsive design"
4. **Public or Private**: Choose your preference
5. **Initialize with**: Do NOT initialize (we'll do it locally)
6. Click **Create Repository**
7. **Copy the repository URL** (looks like: `https://github.com/YOUR_USERNAME/portfolio.git`)

---

## Step 3️⃣: Push Your Code to GitHub

After installing Git, open PowerShell in your project folder and run:

```powershell
# Navigate to your project
cd c:\Users\DELL\OneDrive\Desktop\Riishi

# Configure Git (do this once)
git config --global user.name "Your Full Name"
git config --global user.email "your.email@gmail.com"

# Initialize repository
git init

# Add all files
git add .

# Commit your changes
git commit -m "Enhanced portfolio with interactive animations, dark mode, and responsive design"

# Add remote repository (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## Step 4️⃣: Verify on GitHub

1. Go to your GitHub repository
2. You should see all your files
3. View your portfolio code online!

---

## 📝 What Gets Pushed

✅ All enhanced React components
✅ Animated CSS styles
✅ Dark mode implementation
✅ Responsive design
✅ Documentation files
✅ package.json and dependencies
✅ All configuration files

---

## 🔑 Important Notes

- **GitHub Username**: Replace `YOUR_USERNAME` with your actual GitHub username
- **Email**: Use the email associated with your GitHub account
- **Repository URL**: You'll find this on your GitHub repository page (green "Code" button)

---

## ❓ Need Help?

1. **Git not found after installing**: Restart your terminal
2. **Authentication issues**: Use GitHub Personal Access Token instead of password
3. **Already have git init**: Skip `git init` step
4. **Want to see status**: Run `git status`

---

## 🚀 After Pushing

Your portfolio will be on GitHub and you can:
- Share the link with recruiters
- Deploy it using GitHub Pages
- Continue developing and pushing updates
- Show your version control skills

---

**Once Git is installed, run the commands in Step 3️⃣ to push your code!**
