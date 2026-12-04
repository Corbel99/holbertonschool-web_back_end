#!/usr/bin/env python3
"""Liste tous les documents d'une collection MongoDB"""


def list_all(mongo_collection):
    """Renvoie la liste de tous les documents de la collection"""
    documents = []
    for document in mongo_collection.find():
        documents.append(document)
    return documents
