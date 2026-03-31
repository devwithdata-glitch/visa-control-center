from pathlib import Path


def main() -> None:
    for idx, line in enumerate(Path("README.md").read_text().splitlines(), 1):
        if idx <= 40:
            print(f"{idx}: {line}")


if __name__ == "__main__":
    main()
