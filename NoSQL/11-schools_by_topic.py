#!/usr/bin/env python3
"""Cherche les écoles qui ont un sujet précis"""


def schools_by_topic(mongo_collection, topic):
    """Renvoie la liste des écoles dont la liste topics contient topic"""
    ecoles = []
    for document in mongo_collection.find({"topics": topic}):
        ecoles.append(document)
    return ecoles
