#!/bin/bash

# Run Jenkins Agent
# Edit these values after setting up the agent in Jenkins

JENKINS_URL="http://your-dokploy-tailscale-ip:8080"
AGENT_SECRET="your-agent-secret-here"
AGENT_NAME="dev-machine"
AGENT_DIR="$HOME/jenkins-agent"

# Download agent.jar if not present
if [ ! -f "$AGENT_DIR/agent.jar" ]; then
    echo "Downloading agent.jar..."
    curl -o "$AGENT_DIR/agent.jar" "$JENKINS_URL/jnlpJars/agent.jar"
fi

# Run the agent
java -jar "$AGENT_DIR/agent.jar" \
    -url "$JENKINS_URL" \
    -secret "$AGENT_SECRET" \
    -name "$AGENT_NAME" \
    -workDir "$AGENT_DIR/workspace"
