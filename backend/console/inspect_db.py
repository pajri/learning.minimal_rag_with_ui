import os

import chromadb

from infrastructure.config import settings

collection_name = "rag_collection"
persist_dir = os.path.join(settings.chroma_persist_dir, collection_name)
client = chromadb.PersistentClient(path=persist_dir)

# List collections
print("Collections:")
print(client.list_collections())

# Get the collection from the same per-collection persistence directory used by ChromaStore.
collection = client.get_collection(collection_name)

# Get all data
data = collection.get()

print("\nDocuments:")
for doc in data["documents"]:
    print(doc)

print("\nIDs:")
print(data["ids"])

print("\nEmbeddings length:")
print(len(data["embeddings"]))
