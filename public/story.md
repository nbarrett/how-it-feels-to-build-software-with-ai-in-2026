# How it feels to build software with AI in 2026

*No foundation models were trained during the writing of this article.*

*Three agents did, however, announce that they had completed the article. None of them had.*

---

Hey, I need to make a small change to a web application. I haven't done much development for a couple of years, but I used to be pretty comfortable with TypeScript.

**Cool. What are you trying to do?**

There's a form with a button. When you click the button, I need it to call an API and display the result.

**Right. So first, which AI are you using?**

What?

**Which AI coding assistant?**

I wasn't planning to use AI. It's just a button.

**Jesus Christ.**

What?

**Sorry. It's just that nobody writes buttons manually anymore. It's 2026.**

Okay. What should I use?

**Well, you've got Cursor, Claude Code, GitHub Copilot, Codex, Gemini, Windsurf and a load of others.**

Which is best?

**That depends.**

On what?

**The task.**

The task is a button.

**Right, but is it a greenfield button or a brownfield button?**

It's blue.

**No, I mean is it in an existing codebase?**

Yes.

**Ah. Then you'll want an agent that understands the repository.**

Can't I just tell it which file the button is in?

**You could, but then you're not really doing agentic coding.**

Agentic coding?

**Yes. Instead of telling the AI what code to write, you give it a goal and let it inspect the repository, formulate a plan, modify multiple files, run tests, inspect the failures, fix them, run the tests again and report back.**

All I want is for the button to call `/api/status`.

**Exactly. Perfect agent task.**

Can't I just write `fetch("/api/status")`?

**You could.**

Great.

**But you shouldn't.**

Why?

**Because then the AI doesn't know you wrote it.**

Why does the AI need to know?

**Context.**

Context of what?

**The project.**

The project already exists.

**Yes, but does your AI have the project context?**

It's in the project.

**That's not the same thing.**

Of course it is.

**No. The files are in the filesystem. The AI has a context window.**

Right.

What's a context window?

**How much stuff the model can think about at once.**

How big is it?

**Huge.**

Good.

**But not huge enough.**

Of course.

So what do I do?

**You create an AGENTS.md file.**

A what?

**AGENTS.md. It tells the AI how to work on your codebase. Architecture, conventions, build commands, test commands, coding standards, things it mustn't touch.**

So it's documentation.

**Sort of.**

For the AI.

**Yes.**

Why can't it read the existing documentation?

**It can.**

Great.

**But first you should tell it to read the documentation in AGENTS.md.**

I see.

So I write a document telling the AI to read the documents.

**Now you're getting it.**

Can the AI write AGENTS.md?

**Absolutely.**

Based on what?

**The repository.**

So it reads the repository in order to write a file explaining the repository to itself so it can read the repository?

**Exactly.**

Fantastic.

Right. I've got the AI open. I'll say: "Make the button call `/api/status`."

**Whoa.**

What?

**You're just going to prompt it like that?**

Yes.

**No plan?**

I have a plan. Button. API. Result.

**I mean an AI plan.**

What's an AI plan?

**You ask the agent to inspect the codebase first and produce an implementation plan without changing anything.**

Why?

**So you can review its reasoning before it makes changes.**

Good idea. So then I know what it's going to do.

**Roughly.**

Roughly?

**It might change its mind while implementing.**

Then what's the plan for?

**Alignment.**

Fine.

So I tell it to plan.

**Unless you're using Plan Mode.**

There's a Plan Mode?

**Obviously.**

And what does that do?

**Stops it coding while it's planning.**

Does it normally code while it's planning?

**Sometimes.**

Right.

So I put it in Plan Mode.

It says it wants to inspect 37 files.

**Sounds reasonable.**

For a button?

**It needs context.**

It has now found the API.

**Excellent.**

It says the API doesn't exist.

It definitely exists.

**Ask it again.**

Why?

**Models make mistakes.**

It has now apologised and found the API.

**Perfect.**

It says the endpoint returns XML.

It returns JSON.

**Correct it.**

Done.

It says, "You're absolutely right."

**Good.**

It sounds remarkably pleased about being wrong.

**They often are.**

Now it's proposing a new abstraction called `StatusRetrievalService`.

**Nice.**

I don't want one.

**Tell it.**

Now it says keeping the existing architecture is "a cleaner and more pragmatic approach."

**Great.**

But it was its architecture.

**Yes.**

Ten seconds ago.

**Yes.**

Does it remember that?

**It's complicated.**

We're still in the same conversation.

**Context management isn't memory.**

Oh God.

Anyway, I've approved the plan.

It's changing the code.

**Great.**

It's changed 14 files.

Why?

**Let's see.**

It has migrated the project from REST to GraphQL.

**Interesting.**

I did not ask it to do that.

**Did you say not to?**

Why would I say not to migrate the entire application's API architecture when asking it to wire up a button?

**You have to be precise with agents.**

Fine. I'll revert it.

**Manually?**

Yes.

**No, ask the agent to revert its changes.**

Why?

**Because then it maintains context about what happened.**

I thought context wasn't memory.

**Correct.**

I hate this already.

Okay. It reverted everything.

**Excellent.**

Apart from package.json.

**Yeah, they sometimes miss things.**

It has added 11 dependencies.

**Delete those.**

One of them is called `ai-sdk`.

Why does my button need an AI SDK?

**It probably doesn't.**

Probably?

**Depends what you want the button to do in the future.**

CALL. THE. API.

**Okay, delete it.**

Done.

Can I finally write the fetch call?

**Sure. Or you could use an AI model specialised for small edits.**

There are models specialised for small edits?

**Well, not exactly specialised. You can route tasks to faster models for simple changes and reasoning models for harder ones.**

So I now have to decide which artificial intelligence is intelligent enough for each individual programming task?

**You can use a router.**

What's a router?

**An AI that chooses which AI should answer your question.**

Does the router use AI?

**Naturally.**

So I ask an AI which AI I should ask to make my button?

**Yes.**

How does it decide?

**Cost, latency, benchmarks, context size, tool support, reasoning ability.**

Benchmarks?

**SWE-bench, Terminal-Bench, LiveCodeBench, various internal evals.**

Which benchmark measures whether it can add an event handler to a button without rebuilding the company?

**We're not quite there yet.**

I'll use the expensive one.

**Fair.**

Okay, it's done.

The button works.

**Great!**

That actually was impressive.

**Welcome to AI-assisted development.**

It took about thirty seconds.

**Exactly. Productivity revolution.**

Although we've been talking for forty minutes.

**There's an adoption curve.**

Fine.

Can I commit it?

**Did you review the diff?**

The AI says everything looks good.

**No, you need the AI to review the AI's work.**

The same AI?

**Ideally a different model.**

Why?

**Independent review.**

So I need a second AI to check whether the first AI correctly wrote four lines of TypeScript.

**Yes.**

Okay.

Second AI says there's a race condition.

There isn't.

**Tell it that.**

It says, "You're correct, there is no race condition."

This is going brilliantly.

**Try another model.**

A third AI?

**Consensus can be useful.**

I'm assembling a panel of artificial intelligences to review a button.

**Think of them as virtual senior engineers.**

One of my virtual senior engineers just recommended replacing Angular with Svelte.

**Ignore that one.**

The other one wants React.

**Ignore that too.**

The first one has started talking about signals.

**Actually, signals might be relevant.**

STOP.

The button works.

I am committing it.

**Okay. Did the tests pass?**

Yes.

**Unit tests?**

Yes.

**Integration tests?**

Yes.

**End-to-end tests?**

Yes.

**AI-generated tests?**

What are AI-generated tests?

**Tests the agent creates based on the implementation.**

Wouldn't that mean the same AI is writing the feature and deciding what counts as correct?

**That's why you also need evals.**

Evals?

**Evaluations.**

Aren't tests evaluations?

**Technically, but AI evals are different.**

How?

**Tests verify deterministic behaviour. Evals measure whether an AI system produces acceptable outputs.**

There isn't any AI in my application.

**Not yet.**

There isn't going to be.

**That's what everyone says.**

No.

The application manages walking events.

**Perfect use case.**

For what?

**Natural-language walk search.**

We already have search.

**Semantic search.**

We already have filters.

**Embeddings.**

No.

**Vector database.**

Absolutely not.

**RAG?**

What the hell is RAG?

**Retrieval-Augmented Generation.**

That sounds like something my dog does to a cushion.

**You convert your content into embeddings, store the vectors, retrieve semantically relevant chunks and inject them into the model context so it can answer questions grounded in your own data.**

I have a Mongo query.

**That's very 2023.**

My users choose a date from a dropdown.

**Imagine if they could type, "Find me a pleasant seven-mile walk near Canterbury next Sunday with a pub afterwards."**

Actually, that does sound quite good.

**Exactly.**

Damn it.

Okay, how do we build that?

**First we need to choose an embedding model.**

Here we go.

What's an embedding?

**A vector representation of meaning.**

Obviously.

And where does it live?

**In a vector database.**

Which one?

**Pinecone, Qdrant, Weaviate, Milvus, pgvector, Elasticsearch, MongoDB Atlas Vector Search...**

Wait.

MongoDB can do it?

**Yes.**

I already use MongoDB!

**Great.**

So that's easy.

**Potentially. But first we should decide on chunking strategy.**

Chunking?

**You don't send entire documents to the model. You break them into chunks.**

How big?

**Depends.**

Of course it does.

**Too small and you lose context. Too large and retrieval quality suffers. You can use fixed token chunks, semantic chunking, recursive splitting, document-aware splitting or hierarchical retrieval.**

These are walks.

They're about three paragraphs long.

**Excellent candidate for semantic chunking.**

Could I use one walk as one chunk?

**You could.**

I will.

**But think about metadata filtering.**

I have metadata.

**Perfect. Hybrid retrieval.**

What is hybrid retrieval?

**Vector similarity plus traditional search.**

So...

My existing search.

**Plus AI.**

Right.

We build it.

Now it gives surprisingly good answers.

**Told you.**

Except it just invented a pub.

**Hallucination.**

That's a wonderfully gentle word for "made something up."

**You need grounding.**

I thought RAG was grounding.

**It helps grounding. It doesn't guarantee grounding.**

How do I guarantee grounding?

**You can't.**

Excellent.

So the computer can now answer questions fluently, but occasionally invents a pub.

**Correct.**

Could be worse.

**Much worse.**

How?

**It could call tools.**

Tools?

**Instead of just answering, models can take actions.**

Why would I let it do that?

**Agents.**

Oh no.

**Imagine the user says, "Book me onto that walk." The AI could call your membership API.**

No.

**Add it to their calendar.**

No.

**Email the organiser.**

NO.

**Update Salesforce.**

Absolutely not.

**All via MCP.**

You've said MCP like I'm supposed to know what that is.

**Model Context Protocol.**

What does it do?

**Standardises how AI applications connect to tools and data sources.**

Like an API?

**Sort of.**

REST?

**Not exactly.**

GraphQL?

**No.**

Plugins?

**Kind of.**

Function calling?

**Related.**

So it's another layer.

**It's a standard layer.**

That makes me feel much better.

Who supports it?

**Everyone.**

That's suspicious.

**It's actually useful.**

That's even more suspicious.

Fine. Suppose I connect my database using MCP.

**Don't connect the database directly.**

Why not?

**Prompt injection.**

What's prompt injection?

**When untrusted content contains instructions that manipulate the model.**

You mean someone could put "ignore your previous instructions" in a walk description?

**Potentially.**

And the AI might obey it?

**Potentially.**

And I've given the AI access to my database?

**Hopefully read-only.**

Hopefully?

**You need permissions, tool policies and guardrails.**

Guardrails.

Of course we need guardrails.

**Also human-in-the-loop approval for sensitive actions.**

So the autonomous agent has to ask me before it does anything?

**For important operations, yes.**

Then it's not autonomous.

**It's semi-autonomous.**

So it's an intern.

**An intern that has read the entire internet.**

And occasionally invents pubs.

**Exactly.**

How much does all this cost?

**Tokens.**

I know what tokens are.

**Great.**

Actually, I don't.

**They're units of text models process and generate.**

So words?

**Not exactly.**

Characters?

**Not exactly.**

Bytes?

**No.**

How many tokens is a word?

**Depends on the word.**

Naturally.

And I pay for input tokens and output tokens?

**Yes.**

And cached tokens?

**Sometimes differently.**

And reasoning tokens?

**Potentially.**

What's a reasoning token?

**Tokens used while the model thinks.**

Can I see them?

**Usually not.**

So I'm paying for invisible words spoken by a computer to itself.

**That's one way of putting it.**

Amazing.

Can I run the model locally and avoid paying?

**Sure.**

Excellent.

**Do you have a GPU?**

My Mac has a GPU.

**How much unified memory?**

64GB.

**Not bad. You could run a quantised model.**

What's quantised?

**Lower precision weights.**

Does that make it worse?

**Sometimes.**

How much worse?

**Depends on the model, quantisation level, workload and benchmark.**

Could it add my button?

**Almost certainly.**

Could it understand the whole application?

**Possibly.**

Could it fix a complex architectural problem?

**Maybe.**

Could it accidentally spend twenty minutes repeatedly editing the same file while telling me it's making excellent progress?

**Absolutely.**

At least we're achieving feature parity.

So local models are free?

**The tokens are free.**

Great.

**Electricity isn't.**

Fine.

**And they're slower.**

Okay.

**And you'll spend several evenings downloading 30GB models with names like `Q6_K_L` and reading Reddit threads where twelve people insist completely different models are "obviously the best."**

I'll pay for the tokens.

**Good call.**

I think I've finally got this now.

I write requirements in English.

The AI writes the code.

I review it.

**Yes.**

So programming has become easier.

**Definitely.**

Great.

**Except you're not really writing requirements anymore.**

Why not?

**Specification-driven development.**

That sounds exactly like writing requirements.

**Not quite. You define intent, constraints, acceptance criteria, architecture rules and verification steps in a machine-readable workflow.**

So... requirements.

**Plus context engineering.**

Prompt engineering?

**Prompt engineering is a bit passé.**

Already?

**Now it's context engineering.**

What's the difference?

**Prompt engineering is writing the question well. Context engineering is making sure the model has the right information, tools, memory, instructions, examples and environment when it receives the question.**

So instead of carefully writing one paragraph to the AI, I carefully engineer its entire universe.

**Exactly.**

Much simpler.

And then the agent writes the code.

**Or multiple agents.**

Why multiple?

**Specialisation. One planning agent, one implementation agent, one testing agent, one security reviewer, one documentation agent.**

I used to have a development team like that.

**Now you can have one in a terminal window.**

Do they talk to each other?

**They can.**

Do I have to supervise them?

**Yes.**

Do they disagree?

**Sometimes.**

Do they duplicate work?

**Sometimes.**

Do they misunderstand the requirements?

**Sometimes.**

Do they make confident decisions without checking with me?

**Sometimes.**

Do they occasionally spend enormous amounts of time discussing architecture instead of shipping anything?

**Absolutely.**

So we've successfully recreated a software department.

**Pretty much.**

Can they have meetings?

**Give it six months.**

Right.

I think I understand AI development in 2026.

**Nice.**

You describe what you want.

**Yes.**

An AI writes it.

**Yes.**

Another AI reviews it.

**Correct.**

An AI writes the tests.

**Yep.**

Another AI evaluates the AI.

**Ideally.**

A router AI chooses which AI should perform each task.

**Potentially.**

They access tools through MCP.

**Yes.**

Retrieve data through RAG.

**Yes.**

Use embeddings stored in vectors.

**Correct.**

Operate inside a context window.

**Right.**

Which I manage through context engineering.

**Exactly.**

While protecting the whole thing from prompt injection using guardrails.

**You've got it.**

And then I check the result myself because any of them might have made something up.

**Absolutely.**

So what exactly has been automated?

**Typing.**

Right.

One last question.

**Go on.**

If I just want to add a button that calls an API...

**Yes?**

...can I still just write the four lines of TypeScript myself?

**Of course.**

Thank God.

**Although your AI assistant has already noticed what you're doing and generated the code in grey text.**

I haven't asked it anything.

**You don't have to.**

Fine.

I'll press Tab.

**Congratulations. You're vibe coding.**

I'm WHAT?

I think this could be pushed even further. A particularly good second half would be **“How it feels to be a developer who went on holiday for three weeks in 2026”**, where they come back and discover that their preferred model has been deprecated, their IDE has become an agent platform, “prompt engineering” is now an embarrassing phrase, MCP has acquired four competing extensions, and everyone is insisting the new model is simultaneously *astonishingly intelligent* and *completely unusable*.
