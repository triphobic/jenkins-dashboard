#!/bin/bash

# Jenkins Agent Setup Script for macOS Dev Machine
# Run this on your dev machine to set up the Jenkins agent

set -e

AGENT_DIR="$HOME/jenkins-agent"
AGENT_JAR="$AGENT_DIR/agent.jar"

echo "=== Jenkins Agent Setup ==="

# Create agent directory
mkdir -p "$AGENT_DIR"
mkdir -p "$AGENT_DIR/workspace"

# Check for Java
if ! command -v java &> /dev/null; then
    echo "Java not found. Installing via Homebrew..."
    brew install openjdk@17
    echo 'export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"' >> ~/.zshrc
    source ~/.zshrc
fi

echo "Java version:"
java -version

# Download agent.jar from Jenkins controller
# Replace JENKINS_URL with your Dokploy Jenkins URL (Tailscale IP or domain)
JENKINS_URL="${JENKINS_URL:-http://your-dokploy-tailscale-ip:8080}"

echo ""
echo "=== Configuration Required ==="
echo ""
echo "1. Open Jenkins at: $JENKINS_URL"
echo "2. Go to: Manage Jenkins > Nodes > New Node"
echo "3. Create a node with:"
echo "   - Name: dev-machine"
echo "   - Type: Permanent Agent"
echo "   - Remote root directory: $AGENT_DIR/workspace"
echo "   - Labels: macos playwright"
echo "   - Launch method: Launch agent by connecting it to the controller"
echo ""
echo "4. After creating, click on the agent and download agent.jar"
echo "   Or run: curl -o $AGENT_JAR $JENKINS_URL/jnlpJars/agent.jar"
echo ""
echo "5. Copy the secret from the agent page"
echo ""
echo "6. Run the agent with:"
echo "   java -jar $AGENT_JAR -url $JENKINS_URL -secret YOUR_SECRET -name dev-machine -workDir $AGENT_DIR/workspace"
echo ""

# Create launchd plist for auto-start (optional)
cat > "$AGENT_DIR/com.jenkins.agent.plist" << 'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.jenkins.agent</string>
    <key>ProgramArguments</key>
    <array>
        <string>/usr/bin/java</string>
        <string>-jar</string>
        <string>AGENT_DIR/agent.jar</string>
        <string>-url</string>
        <string>JENKINS_URL</string>
        <string>-secret</string>
        <string>YOUR_SECRET</string>
        <string>-name</string>
        <string>dev-machine</string>
        <string>-workDir</string>
        <string>AGENT_DIR/workspace</string>
    </array>
    <key>RunAtLoad</key>
    <true/>
    <key>KeepAlive</key>
    <true/>
    <key>StandardOutPath</key>
    <string>AGENT_DIR/jenkins-agent.log</string>
    <key>StandardErrorPath</key>
    <string>AGENT_DIR/jenkins-agent.error.log</string>
</dict>
</plist>
PLIST

# Replace placeholders
sed -i '' "s|AGENT_DIR|$AGENT_DIR|g" "$AGENT_DIR/com.jenkins.agent.plist"

echo "=== Auto-start Setup (Optional) ==="
echo ""
echo "To run agent on startup, edit the plist with your secret and URL, then:"
echo "  cp $AGENT_DIR/com.jenkins.agent.plist ~/Library/LaunchAgents/"
echo "  launchctl load ~/Library/LaunchAgents/com.jenkins.agent.plist"
echo ""
echo "Setup complete! Follow the steps above to connect your agent."
