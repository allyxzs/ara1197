.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1197 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1197 demo
grafico:
	./bin/ara1197 grafico assets/grafico.svg
serve:
	./bin/ara1197 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1197 grafico /tmp/ara1197-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1197-grafico-check.svg
	./bin/ara1197 demo > /dev/null
	./bin/ara1197 analyze exemplo/diario.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
