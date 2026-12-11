import DefaultTheme from 'vitepress/theme'
import './tailwind.css'
import './industrial.css'
import Layout from './Layout.vue'
import FeaturesWiki from './components/FeaturesWiki.vue'
import LandingPage from './components/LandingPage.vue'
import CommandReference from './components/CommandReference.vue'
import DocsSectionTabs from './components/docs/DocsSectionTabs.vue'
import CopyMarkdownButton from './components/docs/CopyMarkdownButton.vue'
import DocCardGroup from './components/docs/DocCardGroup.vue'
import DocCard from './components/docs/DocCard.vue'
import DocCallout from './components/docs/DocCallout.vue'
import DocSteps from './components/docs/DocSteps.vue'
import ScenarioMediaViewer from './components/docs/ScenarioMediaViewer.vue'
import CommandDocBlock from './components/docs/CommandDocBlock.vue'
import ArchitectureDiagram from './components/docs/ArchitectureDiagram.vue'
import MediaGallery from './components/docs/MediaGallery.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('FeaturesWiki', FeaturesWiki)
    app.component('LandingPage', LandingPage)
    app.component('CommandReference', CommandReference)
    app.component('DocsSectionTabs', DocsSectionTabs)
    app.component('CopyMarkdownButton', CopyMarkdownButton)
    app.component('DocCardGroup', DocCardGroup)
    app.component('DocCard', DocCard)
    app.component('DocCallout', DocCallout)
    app.component('DocSteps', DocSteps)
    app.component('ScenarioMediaViewer', ScenarioMediaViewer)
    app.component('CommandDocBlock', CommandDocBlock)
    app.component('ArchitectureDiagram', ArchitectureDiagram)
    app.component('MediaGallery', MediaGallery)
  },
}
