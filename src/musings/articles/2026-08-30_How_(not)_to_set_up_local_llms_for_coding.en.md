A future where software developers don't rely on agentic workflows for a significant portion of their work seems increasingly unlikely.
Unfortunately, this creates a huge reliance on a small number of very shady companies.
For this reason, over the last few months I have grown increasingly interested in the viability of completely removing the middleman and seeing how viable it is to run a modern agentic work-flow entirely on my own hardware.
Herein is the tale of how I failed to do this, a breakdown of what kind of hardware it would take to make running local LLMs viable, and an analysis of how running one's agentic setup entirely locally may become a real possibility in the near future.

### Motivation

I like LLMs. As a pure technology they are pretty neat.
There is no denying that they can greatly speed-up a developer's workflow, reduce redundant work, and make spinning up complex prototypes trivial.

On the other hand, I emphatically do not like Open AI, Anthropic, Google, Microsoft, Meta, Amazon, and SpaceX.
They steal the work of artists without attribution or compensation, use fear as a marketing strategy,
wrecklessly use enormous amounts of naturual resources at a time when the world is on the brink of climate collapse,
push the technology into every crevis of society whether it belongs there or not,
openly admit that their true value proposition is in taking your job,
and are, without exception, owned by billionaire sleezeballs.

I have no illusion that avoiding these companies' tools will have any impact on the companies that provide them.
That said, as a purely a symbolic middlefinger, a tiny and futile gesture of self-confirmation,
like a prisoner spitting on his executioner before the guillotine inevitably falls, I am bound and determine to use the products these companies provide as little as possible.

### Local Setup

#### Running an LLM Locally

First things first, LLMs at the end of the day are just a pile of probabilities (or weights) that can be downloaded to your computer just like any other data.

[Hugging Face](https://huggingface.co/models), the so-called Github of AI, is **the** place to get these open source models.
As of today, one of the models you see most commonly recommended for local dev workflows is [Qwen3-Coder-30B-A3B](https://huggingface.co/unsloth/Qwen3-Coder-30B-A3B-Instruct-GGUF).
Let's take a look at it.
The 30B in the name means the model has 30 billion parameters, and A3B indicates there are 3 billion parameters active for each token.
So can I run this on my 4-year-old 16GB M2 MacBook?
HuggingFace provides a handy chart to help decide.

This chart lists different quantizations of the model available for download.
Quantization is essentially the process of rounding down a weight.
For example, let's say the model stores a weight as a 16-bit number `0.12345678`,
an 8-bit quantization would round that to `0.1235` and a 4 bit quanitization would round that to `0.12`, saving RAM at the expense of fidelity.
For a 30 billion parameter model like this running at 16-bit, roughly 61GB of spare RAM at a minimum are required.
If we use the 8-bit version we can reduce this to 36GB and at 4-bits we can reduce this all the way down to 18GB.
Unfortunately, on my MacBook, even 4-bits goes way beyond my system capabilities.
2-bits fits but with very little spare room for other system processes, so I am essentially stuck with 1-bit. Will it be smart enough for agentic coding...?

No. Not even close. It couldn't even figure out how to use tools to edit files. It was, however, reasonably quick at answering questions.

Let's try again!

#### My Coding Setup
