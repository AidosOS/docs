---
sidebar_position: 3
---

# Automate Tasks with Workflows

**Audience: Non-technical users** | **Time: ~20 minutes**

A workflow is a sequence of automated actions. Create assistants that work for you, 24/7.

---

## What is a Workflow?

A workflow is like a **recipe**: a series of steps your agent executes automatically.

**Real-world example:**
1. 📧 An email arrives
2. 🤖 The agent reads the email
3. 📋 It creates a task in your todo-list
4. 📅 It adds a calendar event if needed
5. ✅ It sends you a summary

---

## Step 1: Access Workflows

1. Open **Genesis AI**
2. Click the **Workflows** tab (diagram icon)
3. Click **New Workflow**

---

## Step 2: Create Your First Workflow

### Choose a Trigger (When?)

Select what starts your workflow:

| Trigger | Description |
|---------|-------------|
| 📅 Schedule | At a fixed time (e.g. daily at 9am) |
| 📧 Event | When something happens (e.g. new email) |
| 🗣 Voice | When you say a key phrase |
| 📱 Manual | When you press a button |

### Add Actions (What to do?)

Add one or more actions:

1. Click **+ Add Action**
2. Choose from available actions
3. Configure parameters

**Example: Daily Summary**

```
TRIGGER: Daily at 8:00 AM
ACTIONS:
  1. Read unread emails
  2. Summarize important emails
  3. Check today's calendar
  4. Send summary as notification
```

---

## Step 3: Test Your Workflow

1. Click **Test**
2. The workflow runs with simulated data
3. Verify each step works correctly
4. If a step fails, adjust the parameters

---

## Step 4: Activate the Workflow

When everything works:

1. Click **Activate**
2. Your workflow is now live! 🎉
3. You'll receive a notification on each execution

---

## Useful Workflow Examples

| Workflow | Trigger | Actions |
|----------|---------|---------|
| 📰 Tech watch | Every morning | Analyze news → Summarize → Send |
| 📊 Weekly report | Every Monday | Collect data → Generate chart → Email |
| 🛒 Shopping list | "I need to buy" | Create note → Add to todo-list |
| 💰 Budget tracking | Weekly | Analyze spending → Compare budget → Alert |

---

## Next Steps

- 📱 **Tutorial**: [Sync across devices](/docs/tutorials/cross-device-sync)
- 🌍 **Tutorial**: [Publish to Marketplace](/docs/tutorials/marketplace-publish)
- 📖 Read the [advanced documentation](/docs/advanced/workflow-patterns)
