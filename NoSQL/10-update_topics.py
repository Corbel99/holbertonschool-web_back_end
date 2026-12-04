#!/usr/bin/env python3
"""Modifie les sujets d'une école dans une collection MongoDB"""


def update_topics(mongo_collection, name, topics):
    """Remplace les topics de tous les documents qui ont ce name"""
    mongo_collection.update_many({"name": name}, {"$set": {"topics": topics}})
