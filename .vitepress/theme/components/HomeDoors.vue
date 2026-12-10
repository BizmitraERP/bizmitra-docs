<script setup lang="ts">
// Home page: three doors, one per audience (docs home research, 10 Dec 2026).
// Every link goes to a published page, every label states the product's real
// stage, and each door says plainly where its guides stop.
type Task = { title: string; details: string; link: string; icon: string }
type Door = {
  id: string
  title: string
  stage?: string
  intro: string
  tasks: Task[]
  more: { text: string; link: string }
  note?: string
}

// Icon paths (24x24, stroke). Drawn with currentColor so they follow the theme.
const icons: Record<string, string> = {
  link: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><path d="M13 15h4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
}

const doors: Door[] = [
  {
    id: 'erp',
    title: 'Use Bizmitra ERP',
    intro: 'Billing, inventory, accounting and GST in the cloud, for the people who use it every day.',
    tasks: [
      {
        title: 'Connect Tally to Bizmitra ERP',
        details: 'Add the Bizmitra TDL to TallyPrime, connect it to your account and create your company in Bizmitra.',
        link: '/erp/tally/connect',
        icon: 'link',
      },
      {
        title: 'Control who can do what',
        details: 'How roles and company access work, and the history of who changed what.',
        link: '/erp/users/',
        icon: 'shield',
      },
    ],
    more: { text: 'All ERP guides', link: '/erp/' },
    note: 'Guides for sales, purchase, stock, reports and GST are being written.',
  },
  {
    id: 'connector',
    title: 'Run the Tally Connector app',
    stage: 'Private beta · invite-only',
    intro: 'The Windows app that lets an authorized service exchange data with TallyPrime, without exposing Tally to the internet.',
    tasks: [
      {
        title: 'Install and pair',
        details: 'Set it up on the computer where TallyPrime runs, with the pairing code from your software provider.',
        link: '/tally-connector/install-and-pair',
        icon: 'download',
      },
      {
        title: 'Fix a sync problem',
        details: 'Data not showing up, or the app reports a problem? Common causes and what to do about each.',
        link: '/tally-connector/troubleshooting',
        icon: 'wrench',
      },
    ],
    more: { text: 'All Connector guides', link: '/tally-connector/' },
  },
  {
    id: 'api',
    title: 'Build with the API',
    stage: 'Public preview',
    intro: 'Connect your own software to your customers’ TallyPrime through one API.',
    tasks: [
      {
        title: 'Make your first API request',
        details: 'Three calls, in order, starting with a ping that checks your API key works.',
        link: '/developer/getting-started/first-request',
        icon: 'terminal',
      },
      {
        title: 'Know when a connection changes',
        details: 'Six webhook events: Connector or Tally online and offline, and a company linked or unlinked.',
        link: '/developer/webhooks/',
        icon: 'bell',
      },
    ],
    more: { text: 'Developer docs', link: '/developer/' },
  },
]
</script>

<template>
  <div class="bz-doors">
    <section v-for="door in doors" :key="door.id" class="bz-door" :aria-labelledby="`bz-door-${door.id}`">
      <header class="bz-door-head">
        <h2 :id="`bz-door-${door.id}`" class="bz-door-title">{{ door.title }}</h2>
        <span v-if="door.stage" class="bz-door-stage">{{ door.stage }}</span>
        <p class="bz-door-intro">{{ door.intro }}</p>
      </header>

      <ul class="bz-door-tasks">
        <li v-for="task in door.tasks" :key="task.link">
          <a :href="task.link" class="bz-task">
            <span class="bz-task-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" v-html="icons[task.icon]" />
            </span>
            <span class="bz-task-body">
              <span class="bz-task-title">{{ task.title }}</span>
              <span class="bz-task-details">{{ task.details }}</span>
            </span>
          </a>
        </li>
      </ul>

      <p v-if="door.note" class="bz-door-note">{{ door.note }}</p>
      <a :href="door.more.link" class="bz-door-more">{{ door.more.text }} <span aria-hidden="true">→</span></a>
    </section>
  </div>
</template>

<style scoped>
.bz-doors {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin: 8px 0 40px;
}
@media (min-width: 960px) {
  .bz-doors {
    grid-template-columns: repeat(3, 1fr);
  }
}

.bz-door {
  display: flex;
  flex-direction: column;
  padding: 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.bz-door-head {
  margin-bottom: 12px;
}
.vp-doc .bz-door-title,
.bz-door-title {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 20px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.bz-door-stage {
  display: inline-block;
  margin-top: 8px;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 600;
  line-height: 20px;
}
.vp-doc .bz-door-intro,
.bz-door-intro {
  margin: 8px 0 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 22px;
}

.vp-doc .bz-door-tasks,
.bz-door-tasks {
  margin: 0;
  padding: 0;
  list-style: none;
}
.vp-doc .bz-door-tasks li + li {
  margin-top: 8px;
}
.vp-doc a.bz-task,
.bz-task {
  display: flex;
  gap: 12px;
  padding: 12px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: var(--vp-c-bg);
  color: inherit;
  text-decoration: none;
  transition: border-color 0.2s;
}
.vp-doc a.bz-task:hover {
  border-color: var(--vp-c-brand-1);
}
.vp-doc a.bz-task:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.bz-task-icon {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.bz-task-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.bz-task-title {
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}
.bz-task-details {
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 20px;
}

.vp-doc .bz-door-note,
.bz-door-note {
  margin: 12px 0 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 20px;
}
.vp-doc a.bz-door-more,
.bz-door-more {
  margin-top: auto;
  padding-top: 16px;
  color: var(--vp-c-brand-1);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}
.vp-doc a.bz-door-more:hover {
  text-decoration: underline;
}

@media (prefers-reduced-motion: reduce) {
  .bz-task {
    transition: none;
  }
}
</style>
