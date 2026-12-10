model files contains openweight configurations we can use for our personal projects using Ollama. 
In our current setup using 5070ti graophics card, we use the QWEN3.59b model for example. By default context windows for this uses 4k bytes and is not enough for coding. we need to expand to about 32768 (suggested) to 65536(slower but acceptable for larger loads).

if these do not exist yet, run the following

```
ollama create qwen3.5:9b-32k -f Modelfile.qwen64k
```