import { FrontierAccess } from "@/components/charts/FrontierAccess";
import { InvitationHeadStart } from "@/components/charts/InvitationHeadStart";
import { AiResearchShare } from "@/components/charts/AiResearchShare";
import { ClaudeProgress } from "@/components/charts/ClaudeProgress";
import { PriceVsAbility } from "@/components/charts/PriceVsAbility";
import { SubscriptionAffordability } from "@/components/charts/SubscriptionAffordability";
import { WeightsVsHardware } from "@/components/charts/WeightsVsHardware";
import { LanguageTokens } from "@/components/charts/LanguageTokens";
import { AiUseMap } from "@/components/charts/AiUseMap";
import { EuCloudMarket } from "@/components/charts/EuCloudMarket";
import { RegionLag } from "@/components/charts/RegionLag";
import { UniversityModels } from "@/components/charts/UniversityModels";
import { UniversityPartners } from "@/components/charts/UniversityPartners";
import { Chapter, Topic } from "@/components/Chapter";
import { QuickAnswer } from "@/components/QuickAnswer";

// One idea per <p>. Closely linked sentences share it, on lines split by <br />.
function Text({ children }) {
  return (
    <div class="relative space-y-3 text-sm leading-relaxed text-pretty text-ink-soft">
      {children}
    </div>
  );
}

function BigNumber({ value, children }) {
  return (
    <div class="flex items-center gap-4">
      <span class="text-7xl leading-none font-bold text-ink sm:text-8xl">{value}</span>
      <div class="relative space-y-1.5 text-base leading-snug font-bold text-ink">{children}</div>
    </div>
  );
}

export function Access() {
  return (
    <Chapter
      number={4}
      title="Access: who gets to use AI"
      current="access/"
      lede={
        <>
          Minerals, chips and electricity are scarce because they are hard to produce.
          <span class="block">
            The finished AI is different: a few companies decide who can use it, where, and for how
            much.
          </span>
          <span class="block">Here the bottlenecks are socioeconomic and political.</span>
        </>
      }
    >
      <Topic title="Can you afford it?">
        <Text>
          <p>
            A typical AI subscription <a href="https://claude.com/pricing">costs $20 a month</a>.
            That is less than 1% of the median monthly income in the United States and around 1.5%
            in Italy, but more than three quarters of what the median person in Nigeria lives on.
          </p>
        </Text>
        <SubscriptionAffordability class="w-full" />
        <Text>
          <p>
            The price also depends on the language, because companies that build on AI pay per
            token. The same two sentences cost one and a half times as much in Italian as in
            English, and almost six times as much in Amharic, a language of Ethiopia.
          </p>
        </Text>
        <LanguageTokens class="w-full" />
      </Topic>

      <Topic title="Can you use a free one instead?">
        <Text>
          <p>
            Since 2024 every record-breaking model on sale has come from OpenAI, Anthropic or
            Google. Other companies release open-weight models, which anyone can download for free,
            but they reach the same scores five to eight months later.
          </p>
        </Text>
        <FrontierAccess class="w-full" />
        <Text>
          <p>
            Free to download does not mean free to run: one needs a graphics card that the model can
            fit into, and market demand far exceeds supply.
            <br />
            As of December 2026,{" "}
            <QuickAnswer
              href="https://research.meta.ai/blog/muse-glimmer-1-5"
              answer="Muse Glimmer 1.5, made by Meta"
            >
              the best small model
            </QuickAnswer>{" "}
            fits on one gaming PC in five, while{" "}
            <QuickAnswer
              href="https://huggingface.co/moonshotai/Kimi-K3.1-Pro"
              answer="Kimi K3.1 Pro, made by Moonshot, a Chinese company"
            >
              the best one overall
            </QuickAnswer>{" "}
            needs more memory than two{" "}
            <QuickAnswer
              href="https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html"
              answer="Nvidia DGX H100: eight chips with 640 GB of memory in total"
            >
              servers built for AI
            </QuickAnswer>
            .
          </p>
        </Text>
        <WeightsVsHardware class="w-full" />
        <Text>
          <p>
            A free model that does not fit on your PC can still be used online, by paying a company
            to run it. Among the fast and cheap ones, free AI has caught up: DeepSeek and Mistral
            score about the same as Claude Haiku 5.5, at about the same price. Among the powerful
            ones it is still behind: Kimi K3.1 Pro costs half as much as Claude Opus 5.6, but scores
            14 points less.
          </p>
        </Text>
        <PriceVsAbility class="w-full" />
      </Topic>

      <Topic title="Who ends up using it?">
        <Text>
          <p>About 18 people in 100 use AI worldwide, and 30 in Italy.</p>
          <p>
            France is notably among the leaders of the Western world with 48, but the French mostly
            choose a US AI: in{" "}
            <a href="https://arcep.fr/uploads/tx_gspublication/barometre-du-numerique-edition-2026_PRESENTATION.pdf">
              a survey of June 2025
            </a>
            , 63 in 100 users relied mainly on ChatGPT, and only 6 on Le Chat, made by Mistral.
          </p>
          <p>
            The United States makes the best models, but it is only at 31, about the same as Italy.
          </p>
        </Text>
        <AiUseMap class="w-full" />
      </Topic>

      <Topic title="Can Europe do it alone?">
        <Text>
          <p>
            Whoever owns the computers can raise the price, change the rules or{" "}
            <QuickAnswer
              href="https://www.bloomberg.com/news/articles/2025-07-28/microsoft-suspends-services-to-rosneft-backed-india-refiner"
              answer="It happened to Nayara Energy, an Indian oil company. Microsoft cut off its cloud in July 2025, after the EU put sanctions on it, and later restored it."
            >
              switch them off
            </QuickAnswer>
            .
            <br />
            In Europe,{" "}
            <QuickAnswer
              href="https://www.srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15"
              answer="Amazon, Microsoft and Google"
            >
              three US companies
            </QuickAnswer>{" "}
            take €70 of every €100 spent on cloud computing.
            <br />
            As a whole,{" "}
            <QuickAnswer
              href="https://www.srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15"
              answer="SAP and Deutsche Telekom are the largest, followed by OVHcloud, Telecom Italia and Orange"
            >
              European companies
            </QuickAnswer>{" "}
            have more than tripled their sales since 2017, but the market has become more than six
            times as large in the meantime.
          </p>
        </Text>
        <EuCloudMarket class="w-full" />
        <Text>
          <p>
            Europe's best models all come from one company, the French Mistral.
            <br />
            It lags behind the US, but the gap seems to be shrinking faster now.
            <br />
            Chinese labs are also behind US labs, at a steady delay of 5 to 8 months.
          </p>
        </Text>
        <RegionLag class="w-full" />
        <Text>
          <p>
            The trends are encouraging, but even Mistral relies on US hardware. The latest model it
            released was <a href="https://mistral.ai/news/mistral-5">made with Nvidia</a>, and it{" "}
            <a href="https://finance.yahoo.com/sectors/technology/articles/frances-mistral-raises-830-million-060341046.html">
              borrowed $830 million
            </a>{" "}
            to buy its chips.
          </p>
        </Text>
      </Topic>

      <section class="space-y-5 border-2 border-ink bg-beige/25 p-4 sm:p-6">
        <h2 class="text-xl font-bold sm:text-2xl">Universities are being left out</h2>
        <BigNumber value={0}>
          <p>
            <QuickAnswer
              href="https://epoch.ai/data/ai-models-documentation/inclusion"
              answer="Epoch AI lists a model as important when it is among the best of its time, much cited, much used, very expensive to train, or historic."
            >
              important AI models
            </QuickAnswer>{" "}
            made by universities on their own in 2026.
          </p>
          <p>Ten years earlier it was more than one in three.</p>
        </BigNumber>
        <UniversityModels class="w-full" />
        <Text>
          <p>
            A big reason is <a href="https://arxiv.org/abs/2410.23261">the price of compute</a>:
            even ETH Zurich, which runs{" "}
            <QuickAnswer href="https://www.cscs.ch/computers/alps" answer="Alps, mostly in Lugano">
              Switzerland's national supercomputer
            </QuickAnswer>
            , has{" "}
            <QuickAnswer
              chart="university-computers"
              answer="Colossus 2, owned by SpaceXAI, Elon Musk's company"
            >
              less than 1% of the chips
            </QuickAnswer>{" "}
            in a single company's data center.
            <br />
            The other way is to work jointly with a company, but half of these models involve one of
            the same{" "}
            <QuickAnswer
              href="https://epoch.ai/data/ai-models"
              answer="Tsinghua, MIT, Stanford, Washington, Berkeley, Peking, Carnegie Mellon, New York, Cambridge and the Chinese University of Hong Kong"
            >
              ten prestigious universities
            </QuickAnswer>
            .
          </p>
        </Text>
        <UniversityPartners class="w-full" />
      </section>

      <Topic title="Who gets the best AI first?">
        <Text>
          <p>
            Some models are only accessible to select customers. In April 2026 Anthropic invited{" "}
            <QuickAnswer
              href="https://www.anthropic.com/news/expanding-project-glasswing"
              answer="Amazon, Apple, Google, Microsoft, Nvidia and others"
            >
              about 50 organizations
            </QuickAnswer>{" "}
            to test{" "}
            <QuickAnswer
              href="https://www.anthropic.com/research/mythos-preview"
              answer="Claude Mythos Preview"
            >
              an AI that is very good at finding security holes
            </QuickAnswer>
            , saying the public had to wait for{" "}
            <a href="https://www.anthropic.com/glasswing">better protections against misuse</a>.
            Until September, no publicly available AI was able to match the level offered by the
            best invite-only models.
          </p>
        </Text>
        <InvitationHeadStart class="w-full" />
      </Topic>

      <section class="space-y-5 border-2 border-ink bg-beige/25 p-4 sm:p-6">
        <h2 class="text-xl font-bold sm:text-2xl">The newest AI stays inside</h2>
        <Text>
          <p>
            Some models never leave the company. In December 2026 Anthropic{" "}
            <a href="https://www.anthropic.com/dec-2026-alignment-risk-update">wrote</a> that its
            internal model number 7 is "substantially more capable" than{" "}
            <QuickAnswer
              href="https://www.anthropic.com/claude-fable-and-mythos-5-2"
              answer="Claude Fable 5.2"
            >
              the best Claude on sale
            </QuickAnswer>{" "}
            at the time, and that it{" "}
            <a href="https://www.anthropic.com/dec-2026-aird-risk-update">does not plan</a> to
            release it. Currently, the last top-tier model released by Anthropic is still{" "}
            <QuickAnswer
              href="https://www.anthropic.com/claude-fable-and-mythos-5-2"
              answer="Claude Mythos 5.2, on 9 November 2026"
            >
              model 3
            </QuickAnswer>
            .
          </p>
          <p>
            Inside the company, these models help build the next ones. In February 2026 AI did most
            of the work in less than 1% of Anthropic's research. By late November it did in half of
            it, and it wrote nearly all the code.
            <br />
            However, customers cannot do the same with the latest release: Claude Opus 5.6{" "}
            <a href="https://www.anthropic.com/news/expanding-safeguards-ai-research">
              blocks work on building new language models
            </a>
            , while Anthropic's internal models have no such limit. Anthropic says this keeps
            dangerous AI from spreading and China from catching up, while{" "}
            <a href="https://www.cnbc.com/2026/12/20/anthropic-ai-claude.html">critics</a> say it
            puts more power in the hands of a few companies.
          </p>
        </Text>
        <AiResearchShare class="w-full" />
        <Text>
          <p>
            Anthropic's models are also improving faster: METR, an independent research group,{" "}
            <a href="https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/">
              estimates
            </a>{" "}
            about twice as fast as before October 2025, mostly thanks to AI. Anthropic cut most of
            the key evidence from the public report, so we have to take METR's word for it.
          </p>
        </Text>
        <ClaudeProgress class="w-full" />
        <p class="border-t border-ink/25 pt-3 text-xs leading-relaxed text-ink-soft">
          This section is about Anthropic because it publishes these figures. OpenAI, Google and the
          others may work the same way, but we do not have their numbers.
        </p>
      </section>
    </Chapter>
  );
}
