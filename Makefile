.PHONY: help models clean run

help:
	@echo "Available commands:"
	@echo "  make models  - Build local 64K and 128K Ollama models"
	@echo "  make run     - Launch OpenCode in this repository"
	@echo "  make clean   - Remove custom local model tags"

models:
	@ollama list | grep -q "^qwen3.5:9b " || ollama pull qwen3.5:9b
	ollama create qwen3.5:9b-64k -f ./model_files/Modelfile.qwen64k
	ollama create qwen3.5:9b-128k -f ./model_files/Modelfile.qwen128k

run:
	opencode

clean:
	-ollama rm qwen3.5:9b-64k
	-ollama rm qwen3.5:9b-128k