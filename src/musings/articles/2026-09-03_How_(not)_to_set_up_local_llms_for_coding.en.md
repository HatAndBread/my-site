### Motivation

A future where software developers don't rely on agentic workflows for a significant portion of their work seems increasingly unlikely.
Unfortunately, this forces developers to trust a small number of shady companies owned by billionare sleezeballs with their data.
For this reason, I have grown increasingly interested in completely removing the middleman and exploring the viablility of running a modern agentic work-flow entirely on my own hardware.
Herein is the tale of how I failed to do this, and a breakdown of what kind of hardware it would take to make it succeed.

### Setup

#### Local LLM Runners

Before we do anything, we need to have a way to run LLMs on our own hardware.
The standard choices for this are:

- Ollama: A GUI and CLI tool that can run any OpenAI compatable models.
- LM Studio: Similar to Ollama, but with more configuration options exposed in the GUI.
- llama.ccp: The core that powers the above two runners and can be used directly if you have the patience for it.

For the sake of simplicity, I decided to go with [Ollama](https://ollama.com/).
Ollama allows you to easily adjust context size, run a model server, and has built-in integrations with many coding harnesses.

<img src="../public/01.png" width="100%" alt="screenshot"/>

<p style="text-align: center; font-size: 0.8rem;">Running Ollama as a chat bot locally</p>

#### Development Setup

Although popular tools like Cursor and Claude lock you into certain providers, there are plenty of options for working with local models.
Popular setups seem to be:

- VS Code with the [Continue](https://marketplace.visualstudio.com/items?itemName=Continue.continue) plugin.
- NVim with [OpenCode](https://opencode.ai/)

As a long-time Nvim fan, I went with the latter.
OpenCode is essentially an open source version of Claude Code or Codex, allowing you to plugin to your preferred provider with an API key,
or, like in our case, use local LLMs.

#### Downloading an appropriate model

The next step is to download a model directly on to your computer.

[Hugging Face](https://huggingface.co/models), the so-called Github of AI, is **the** place to get open source models.
As of today, one of the models you see most commonly recommended for local dev workflows is [Qwen3-Coder-30B-A3B](https://huggingface.co/unsloth/Qwen3-Coder-30B-A3B-Instruct-GGUF).
Let's take a look at it.
The 30B in the name means the model has 30 billion parameters, and A3B indicates there are 3 billion parameters active for each token.
So can I run this on my 4-year-old 16GB M2 MacBook?
HuggingFace provides a handy chart to help decide.

<img src="../public/02.png" width="100%" alt="screenshot"/>

This chart lists different quantizations of the model available for download.
Quantization is essentially the process of rounding down a weight.
For example, let's say the model stores a weight as a 16-bit number `0.12345678`,
an 8-bit quantization would round that to `0.1235` and a 4 bit quanitization would round that to `0.12`, saving RAM at the expense of fidelity.
For a 30 billion parameter model like this running at 16-bits, roughly 61GB of spare RAM at a minimum are required.
If we use the 8-bit version we can reduce this to 36GB and at 4-bits we can reduce this all the way down to 18GB.
Unfortunately, on my MacBook, even 4-bits goes way beyond my system capabilities.
2-bits fits, but with very little spare room for other system processes, so I am essentially stuck with 1-bit. Will it be smart enough for agentic coding...?

🥁

No. Not even close. It couldn't even figure out how to use tools to edit files. It was, however, reasonably quick at answering questions.

Let's try again! There are basically four things you have to balance: the number of parameters, the quantization, the available context size, and the limitations of your hardware.
Given my 16GB of RAM, the trick is to find a model that can work comfortably within those limitations.
I pretty much always have at least 5GB taken up by various things that I need for work (docker, web browsers, slack etc),
so I need something that fits comfortably under 10GB, with perferably at least 4-bit quantization.

The closest I managed to come was with [Qwen3-8B-GGUF](https://huggingface.co/Qwen/Qwen3-8B-GGUF), an 8 billion parameter 4-bit model, which works comfortably within my hardware limitations. So how was it? Pretty bad. It took quite a lot of effort to get it to add a single `console.log` to a javascript file, and even that was painfully slow.

So, is the dream dead? I don't think so.
People who have the hardware to run larger models at higher quantizations get some pretty impressive results.
Some examples from YouTube:

- https://www.youtube.com/watch?v=zPqcS5AvQvQ
- https://www.youtube.com/watch?v=8JRJq4EEdik
- https://www.youtube.com/watch?v=OnKuAkok07I

#### Hardware

So what kind of hardware would I need to have to realistically do agentic coding locally.
The consensus seems to be at least 32GB and preferrably 64GB with unified memory, or double that for a GPU.

That pushes things into at least the 600,000 yen range for a MacBook, and a bit less for a DIY approach with a high quality GPU.
Expensive, but not absurdly so.
My hope is that as models become more efficient and demand for running LLMs off-cloud grows, in a few years it will be viable to do agentic workflows on common consumer hardware.
Until then I guess I will put up with Claude when I have to and use my own brain when I don't.
